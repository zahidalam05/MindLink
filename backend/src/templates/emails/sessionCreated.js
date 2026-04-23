const sessionCreatedEmail = (userName, sessionDetails) => {
    const { topic, date, time, duration } = sessionDetails;
    
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; background: #f5f5f5; margin: 0; padding: 20px; }
            .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
            .header { background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); padding: 30px; text-align: center; color: white; }
            .content { padding: 30px; }
            .session-details { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .detail-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #e9ecef; }
            .detail-label { font-weight: 600; color: #495057; }
            .detail-value { color: #212529; }
            .footer { background: #f8f9fa; padding: 20px; text-align: center; color: #6c757d; font-size: 14px; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🎉 Session Created Successfully!</h1>
            </div>
            <div class="content">
                <p>Hi ${userName},</p>
                <p>Congratulations! Your session has been created successfully. We're excited to help you connect with others.</p>
                
                <div class="session-details">
                    <h3 style="margin-top: 0;">Session Details</h3>
                    <div class="detail-row">
                        <span class="detail-label">Topic:</span>
                        <span class="detail-value">${topic}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Date:</span>
                        <span class="detail-value">${new Date(date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Time:</span>
                        <span class="detail-value">${time}</span>
                    </div>
                    <div class="detail-row" style="border-bottom: none;">
                        <span class="detail-label">Duration:</span>
                        <span class="detail-value">${duration} minutes</span>
                    </div>
                </div>

                <p>Your session is now live and waiting for participants. The meeting link will become available 30 minutes before the scheduled time.</p>
                
                <p style="color: #6c757d; font-size: 14px;">💡 Tip: Check back closer to the session time to see who has joined!</p>
                
                <div style="text-align: center; margin: 30px 0;">
                    <a href="${process.env.URL || 'https://mind-connect-mit.onrender.com'}/talk-to-strangers" style="display: inline-block; padding: 14px 32px; background: #6366f1; color: white; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px;">Visit Website to Continue</a>
                </div>
            </div>
            <div class="footer">
                <p>Thank you for using MindLink</p>
                <p>Building meaningful connections, one conversation at a time.</p>
            </div>
        </div>
    </body>
    </html>
    `;
};

module.exports = sessionCreatedEmail;
