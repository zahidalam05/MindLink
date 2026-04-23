import React from 'react';

const SessionCard = ({ session, onJoin, isJoining, currentUserId, isPast = false }) => {
    const {
        topic,
        creatorId,
        language,
        date,
        time,
        duration,
        participantsCount,
        maxParticipants,
        meetingLink,
        isJoined
    } = session;

    // Helper function to convert 24-hour time to 12-hour AM/PM format
    const formatTimeTo12Hour = (time24) => {
        if (!time24) return '';
        const [hours, minutes] = time24.split(':').map(Number);
        const period = hours >= 12 ? 'PM' : 'AM';
        const hours12 = hours % 12 || 12; // Convert 0 to 12 for midnight
        return `${hours12}:${minutes.toString().padStart(2, '0')} ${period}`;
    };

    const formattedDate = new Date(date).toLocaleDateString(undefined, {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    const formattedTime = formatTimeTo12Hour(time);
    const isUserSession = currentUserId && creatorId === currentUserId;
    
    // Debug logging (can be removed after verification)
    console.log('Session ownership check:', {
        currentUserId,
        creatorId,
        isUserSession,
        match: currentUserId === creatorId
    });

    return (
        <div className={`session-card glass ${isPast ? 'past' : ''}`}>
            <div className="session-header">
                <span className="language-badge">{language}</span>
                {isPast ? (
                    <span className="completed-badge">Completed</span>
                ) : isUserSession ? (
                    <span className="user-session-badge">Your Session</span>
                ) : (
                    <span className="type-badge">Live Session</span>
                )}
            </div>
            
            <div className="topic-section">
                <span className="topic-label">Topic</span>
                <h3 className="session-topic">{topic || 'No Topic Provided'}</h3>
            </div>
            
            <div className="session-details">
                <div className="detail-item">
                    <span className="label">Date:</span>
                    <span className="value">{formattedDate}</span>
                </div>
                <div className="detail-item">
                    <span className="label">Time:</span>
                    <span className="value">{formattedTime}</span>
                </div>
                <div className="detail-item">
                    <span className="label">Duration:</span>
                    <span className="value">{duration} mins</span>
                </div>
                <div className="detail-item">
                    <span className="label">Created by:</span>
                    <span className="value idtext  ">{creatorId}</span>
                </div>
                <div className="detail-item">
                    <span className="label">Participants:</span>
                    <span className="value">{participantsCount} / {maxParticipants}</span>
                </div>
            </div>

            <div className="session-footer">
                {isPast ? (
                    <button className="join-btn disabled" disabled>
                        Session Ended
                    </button>
                ) : isJoined ? (
                    meetingLink ? (
                        <a 
                            href={meetingLink} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="join-btn active"
                        >
                            Open Meeting Link
                        </a>
                    ) : (
                        <button className="join-btn joined" disabled>
                            Joined (Waiting for min. 2)
                        </button>
                    )
                ) : (
                    <button 
                        onClick={() => onJoin(session._id)} 
                        className="join-btn"
                        disabled={isJoining || participantsCount >= maxParticipants}
                    >
                        {isJoining ? 'Joining...' : participantsCount >= maxParticipants ? 'Full' : 'Join Session'}
                    </button>
                )}
            </div>

            <style jsx>{`
                .idtext{
                   font-size: 0.75rem;
                }
                .session-card {
                    padding: 1.5rem;
                    border-radius: 24px;
                    display: flex;
                    flex-direction: column;
                    gap: 1.25rem;
                    transition: transform 0.3s ease;
                }
                .session-card:hover {
                    transform: translateY(-5px);
                }
                .session-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 0.5rem;
                    flex-wrap: wrap;
                }
                .language-badge {
                    font-size: 0.75rem;
                    color: var(--primary);
                    font-weight: 700;
                    text-transform: uppercase;
                    background: var(--primary-light);
                    padding: 0.25rem 0.6rem;
                    border-radius: 8px;
                }
                .type-badge {
                    font-size: 0.75rem;
                    color: var(--accent);
                    font-weight: 700;
                    text-transform: uppercase;
                    background: #fff1f2;
                    padding: 0.25rem 0.6rem;
                    border-radius: 8px;
                }
                .user-session-badge {
                    font-size: 0.75rem;
                    color: #059669;
                    font-weight: 700;
                    text-transform: uppercase;
                    background: #d1fae5;
                    padding: 0.25rem 0.6rem;
                    border-radius: 8px;
                }
                .completed-badge {
                    font-size: 0.75rem;
                    color: #6b7280;
                    font-weight: 700;
                    text-transform: uppercase;
                    background: #f3f4f6;
                    padding: 0.25rem 0.6rem;
                    border-radius: 8px;
                }
                .session-card.past {
                    opacity: 0.7;
                    background: rgba(255, 255, 255, 0.3);
                }
                .session-topic {
                    font-size: 1.5rem;
                    font-weight: 900;
                    color: var(--neutral-900);
                    margin: 0;
                    line-height: 1.2;
                    letter-spacing: -0.02em;
                }
                .topic-section {
                    margin: 0.25rem 0;
                }
                .topic-label {
                    font-size: 0.7rem;
                    text-transform: uppercase;
                    color: var(--neutral-500);
                    font-weight: 700;
                    letter-spacing: 0.05em;
                    display: block;
                    margin-bottom: 0.25rem;
                }
                .session-details {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }
                .detail-item {
                    display: flex;
                    justify-content: space-between;
                    font-size: 0.95rem;
                }
                .label {
                    color: var(--neutral-600);
                }
                .value {
                    color: var(--neutral-900);
                    font-weight: 600;
                }
                .session-footer {
                    margin-top: 0.5rem;
                }
                .join-btn {
                    width: 100%;
                    padding: 0.8rem;
                    border-radius: 14px;
                    border: none;
                    font-weight: 700;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    text-align: center;
                    display: block;
                }
                .join-btn:not(:disabled) {
                    background: var(--primary);
                    color: white;
                }
                .join-btn:hover:not(:disabled) {
                    background: var(--secondary);
                }
                .join-btn:disabled {
                    background: var(--neutral-200);
                    color: var(--neutral-600);
                    cursor: not-allowed;
                }
                .join-btn.joined {
                    background: var(--success);
                    color: white;
                    opacity: 0.8;
                }
                .join-btn.active {
                    background: var(--accent);
                    color: white;
                }
                .join-btn.active:hover {
                    opacity: 0.9;
                }
            `}</style>
        </div>
    );
};

export default SessionCard;
