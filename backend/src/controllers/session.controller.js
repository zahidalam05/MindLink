const Session = require('../models/Session.model');
const User = require('../models/User.model');
const { sendEmail } = require('../utils/emailService');
const sessionCreatedEmail = require('../templates/emails/sessionCreated');
const sessionJoinedEmail = require('../templates/emails/sessionJoined');
const participantJoinedEmail = require('../templates/emails/participantJoined');

// Helper to generate a random Jitsi link
const generateJitsiLink = () => {
    const randomBuffer = Math.floor(100000000 + Math.random() * 900000000);
    return `https://meet.jit.si/${randomBuffer}`;
};

const createSession = async (req, res) => {
    try {
        const { topic, language, date, time, duration, meetingLink, isCustomLink, maxParticipants } = req.body;

        if (!topic || !language || !date || !time || !duration) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const finalMeetingLink = isCustomLink && meetingLink ? meetingLink : generateJitsiLink();

        const session = new Session({
            topic,
            language,
            date,
            time,
            duration,
            maxParticipants: maxParticipants || 2,
            creator: req.userId,
            participants: [req.userId], // Creator is the first participant
            meetingLink: finalMeetingLink,
            isCustomLink: !!(isCustomLink && meetingLink)
        });

        await session.save();
        
        // Send confirmation email to creator
        try {
            const creator = await User.findById(req.userId);
            if (creator && creator.email) {
                const emailHtml = sessionCreatedEmail(creator.fullName, {
                    topic: session.topic,
                    date: session.date,
                    time: session.time,
                    duration: session.duration
                });
                
                await sendEmail(
                    creator.email,
                    'Session Created Successfully',
                    emailHtml
                );
            }
        } catch (emailError) {
            console.error('Failed to send creation email:', emailError);
            // Don't fail the request if email fails
        }
        
        res.status(201).json(session);
    } catch (error) {
        console.error('Create Session Error:', error);
        res.status(500).json({ message: 'Server error while creating session' });
    }
};

const getSessions = async (req, res) => {
    try {
        // Find all sessions (both active and past)
        // Sessions are kept permanently for history
        const sessions = await Session.find({})
        .populate('creator', 'fullName')
        .sort({ date: -1, time: -1 }); // Most recent first

        // Map sessions to hide private info based on rules
        const formattedSessions = sessions.map(session => {
            const userId = req.userId; // available if user is logged in
            const isParticipant = session.participants.includes(userId);
            
            // Calculate session start time in IST timezone
            // This ensures consistent behavior between local (IST) and production (UTC)
            const [hours, minutes] = session.time.split(':').map(Number);
            
            // Create date in IST (UTC+5:30)
            const sessionDate = new Date(session.date);
            const startTimeIST = new Date(Date.UTC(
                sessionDate.getUTCFullYear(),
                sessionDate.getUTCMonth(),
                sessionDate.getUTCDate(),
                hours,
                minutes,
                0,
                0
            ));
            // Subtract IST offset (5 hours 30 minutes) to get actual UTC time
            startTimeIST.setMinutes(startTimeIST.getMinutes() - 330);
            
            const now = new Date();
            const thirtyMinutes = 30 * 60 * 1000;
            // Link is visible 30 mins before start time
            const isTimeVisible = (startTimeIST.getTime() - now.getTime()) <= thirtyMinutes;

            // Calculate if session has ended (current time > start time + duration)
            const sessionEndTime = new Date(startTimeIST.getTime() + (session.duration * 60 * 1000));
            const isPast = now.getTime() > sessionEndTime.getTime();

            const canShowLink = isParticipant && session.participants.length >= 2 && isTimeVisible;

            return {
                _id: session._id,
                topic: session.topic,
                creatorId: session.creator._id.toString(), // Convert ObjectId to string for comparison
                language: session.language,
                date: session.date,
                time: session.time,
                duration: session.duration,
                participantsCount: session.participants.length,
                maxParticipants: session.maxParticipants || 4,
                meetingLink: canShowLink ? session.meetingLink : null,
                isJoined: isParticipant,
                isTimeVisible, // Useful for frontend to show a countdown or message
                isPast // Indicates if session has ended
            };
        });

        res.status(200).json(formattedSessions);
    } catch (error) {
        console.error('Get Sessions Error:', error);
        res.status(500).json({ message: 'Server error while fetching sessions' });
    }
};

const joinSession = async (req, res) => {
    try {
        const { id } = req.params;
        const session = await Session.findById(id);

        if (!session) {
            return res.status(404).json({ message: 'Session not found' });
        }

        // Check if session is expired
        if (session.expiresAt <= new Date()) {
            return res.status(400).json({ message: 'This session has already ended' });
        }

        // Check if user is already a participant
        if (session.participants.includes(req.userId)) {
            return res.status(400).json({ message: 'You are already in this session' });
        }

        // Check if session is full
        if (session.participants.length >= session.maxParticipants) {
            return res.status(400).json({ message: 'Session is full' });
        }

        // Add user to participants
        session.participants.push(req.userId);
        await session.save();

        // Send emails
        try {
            const joiningUser = await User.findById(req.userId);
            const participantCount = session.participants.length;
            
            // 1. Send confirmation to joining user
            if (joiningUser && joiningUser.email) {
                const joinEmailHtml = sessionJoinedEmail(joiningUser.fullName, {
                    topic: session.topic,
                    date: session.date,
                    time: session.time
                });
                
                await sendEmail(
                    joiningUser.email,
                    'You Joined a Session',
                    joinEmailHtml
                );
            }
            
            // 2. Notify existing participants (only when count >= 2)
            if (participantCount >= 2) {
                const existingParticipantIds = session.participants.filter(
                    id => id.toString() !== req.userId.toString()
                );
                
                const existingParticipants = await User.find({
                    _id: { $in: existingParticipantIds }
                });
                
                for (const participant of existingParticipants) {
                    if (participant.email) {
                        const notifyEmailHtml = participantJoinedEmail(
                            participant.fullName,
                            {
                                topic: session.topic,
                                date: session.date,
                                time: session.time
                            },
                            participantCount
                        );
                        
                        await sendEmail(
                            participant.email,
                            'Someone Joined Your Session',
                            notifyEmailHtml
                        );
                    }
                }
            }
        } catch (emailError) {
            console.error('Failed to send join emails:', emailError);
            // Don't fail the request if email fails
        }

        res.status(200).json({ message: 'Joined session successfully' });
    } catch (error) {
        console.error('Join Session Error:', error);
        res.status(500).json({ message: 'Server error while joining session' });
    }
};

module.exports = {
    createSession,
    getSessions,
    joinSession
};
