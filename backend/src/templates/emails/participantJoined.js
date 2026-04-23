const participantJoinedEmail = (userName, sessionDetails, participantCount) => {
    const { topic, date, time } = sessionDetails;
    
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; background: #f5f5f5; margin: 0; padding: 20px; }
            .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
            .header { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); padding: 30px; text-align: center; color: white; }
            .content { padding: 30px; }
            .highlight { background: #fef3c7; padding: 15px; border-radius: 8px; text-align: center; margin: 20px 0; }
            .footer { background: #f8f9fa; padding: 20px; text-align: center; color: #6c757d; font-size: 14px; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🎊 Someone Joined Your Session!</h1>
            </div>
            <div class="content">
                <p>Hi ${userName},</p>
                <p>Great news! A new participant has joined your session.</p>
                
                <div class="highlight">
                    <h3 style="margin: 0; color: #d97706;">Session: ${topic}</h3>
                    <p style="margin: 10px 0 0 0; font-size: 18px; font-weight: 600;">Total Participants: ${participantCount}</p>
                </div>

                <p><strong>Session Details:</strong></p>
                <p style="margin: 5px 0;"><strong>Date:</strong> ${new Date(date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p style="margin: 5px 0;"><strong>Time:</strong> ${time}</p>

                <p style="margin-top: 20px;">The meeting link will become available 30 minutes before the session starts.</p>
                
                <p style="color: #6c757d; font-size: 14px;">🤝 Get ready for a meaningful conversation!</p>
                
                <div style="text-align: center; margin: 30px 0;">
                    <a href="${process.env.URL || 'https://mind-connect-mit.onrender.com'}/talk-to-strangers" style="display: inline-block; padding: 14px 32px; background: #f59e0b; color: white; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px;">Visit Website to Continue</a>
                </div>
            </div>
            <div class="footer">
                <p>Thank you for using MindLink</p>
            </div>
        </div>
    </body>
    </html>
    `;
};

module.exports = participantJoinedEmail;
