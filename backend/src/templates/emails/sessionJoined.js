const sessionJoinedEmail = (userName, sessionDetails) => {
    const { topic, date, time } = sessionDetails;
    
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; background: #f5f5f5; margin: 0; padding: 20px; }
            .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
            .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); padding: 30px; text-align: center; color: white; }
            .content { padding: 30px; }
            .session-info { background: #f0fdf4; padding: 20px; border-radius: 8px; border-left: 4px solid #10b981; margin: 20px 0; }
            .footer { background: #f8f9fa; padding: 20px; text-align: center; color: #6c757d; font-size: 14px; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>✅ You Joined a Session!</h1>
            </div>
            <div class="content">
                <p>Hi ${userName},</p>
                <p>Welcome! You've successfully joined a session. We're glad you're here.</p>
                
                <div class="session-info">
                    <h3 style="margin-top: 0; color: #059669;">Session: ${topic}</h3>
                    <p style="margin: 5px 0;"><strong>Date:</strong> ${new Date(date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    <p style="margin: 5px 0;"><strong>Time:</strong> ${time}</p>
                </div>

                <p>The meeting link will be available 30 minutes before the session starts, once at least 2 participants have joined.</p>
                
                <p style="color: #6c757d; font-size: 14px;">💬 Remember: This is a safe space for open and respectful conversation.</p>
                
                <div style="text-align: center; margin: 30px 0;">
                    <a href="${process.env.URL || 'https://mind-connect-mit.onrender.com'}/talk-to-strangers" style="display: inline-block; padding: 14px 32px; background: #10b981; color: white; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px;">Visit Website to Continue</a>
                </div>
            </div>
            <div class="footer">
                <p>Thank you for being part of MindLink</p>
            </div>
        </div>
    </body>
    </html>
    `;
};

module.exports = sessionJoinedEmail;
