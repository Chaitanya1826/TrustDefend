const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendOTP = async (email, otp) => {
    try {
        const mailOptions = {
            from: `"TrustDefend" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: 'TrustDefend - Verify Your Email Address',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 10px;">
                    <h2 style="color: #0f172a;">Welcome to TrustDefend!</h2>
                    <p style="color: #475569; font-size: 16px;">
                        Thank you for registering. To complete your signup, please use the following One-Time Password (OTP) to verify your email address.
                    </p>
                    <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; text-align: center; margin: 30px 0;">
                        <span style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #1e293b;">${otp}</span>
                    </div>
                    <p style="color: #475569; font-size: 14px;">
                        This code will expire in 10 minutes. If you did not request this verification, please ignore this email.
                    </p>
                    <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 30px 0;" />
                    <p style="color: #94a3b8; font-size: 12px; text-align: center;">
                        &copy; ${new Date().getFullYear()} TrustDefend. All rights reserved.
                    </p>
                </div>
            `
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('OTP Email sent: %s', info.messageId);
        return true;
    } catch (error) {
        console.error('Error sending OTP email:', error);
        return false;
    }
};

const sendContactEmail = async (name, senderEmail, message) => {
    try {
        const mailOptions = {
            from: `"TrustDefend Contact Form" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_USER, // Send it to ourselves
            replyTo: senderEmail,
            subject: `New Contact Form Submission from ${name}`,
            text: `You have received a new message from the TrustDefend contact form.\n\nName: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 10px;">
                    <h2 style="color: #0f172a;">New Contact Form Submission</h2>
                    <p style="color: #475569; font-size: 16px;"><strong>Name:</strong> ${name}</p>
                    <p style="color: #475569; font-size: 16px;"><strong>Email:</strong> ${senderEmail}</p>
                    <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
                    <p style="color: #1e293b; font-size: 16px; white-space: pre-wrap;">${message}</p>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);
        return true;
    } catch (error) {
        console.error('Error sending contact email:', error);
        return false;
    }
};

const sendPasswordResetEmail = async (email, otp) => {
    try {
        const mailOptions = {
            from: `"TrustDefend Security" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: 'TrustDefend - Password Reset Verification Code',
            text: `Your password reset code is: ${otp}. It will expire in 10 minutes.`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 10px;">
                    <h2 style="color: #0f172a; text-align: center;">Password Reset Request</h2>
                    <p style="color: #475569; font-size: 16px; text-align: center;">You requested to reset your TrustDefend password. Enter the code below to proceed.</p>
                    <div style="background-color: #f8fafc; border: 1px dashed #cbd5e1; padding: 20px; text-align: center; margin: 30px 0; border-radius: 8px;">
                        <span style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #1e293b;">${otp}</span>
                    </div>
                    <p style="color: #64748b; font-size: 14px; text-align: center;">This code will expire in 10 minutes.</p>
                    <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 30px 0;" />
                    <p style="color: #94a3b8; font-size: 12px; text-align: center;">If you did not request a password reset, please ignore this email or contact support.</p>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);
        return true;
    } catch (error) {
        console.error('Error sending password reset email:', error);
        return false;
    }
};

const sendFeedbackEmail = async (userName, userEmail, category, priority, subject, message) => {
    try {
        const mailOptions = {
            from: `"TrustDefend System" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_USER, // Send to admin email
            replyTo: userEmail,
            subject: `New TrustDefend Feedback: [${priority}] ${category} - ${subject}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 10px;">
                    <h2 style="color: #0f172a;">New User Feedback Submitted</h2>
                    <p style="color: #475569; font-size: 16px;"><strong>User:</strong> ${userName} (${userEmail})</p>
                    <p style="color: #475569; font-size: 16px;"><strong>Category:</strong> ${category}</p>
                    <p style="color: #475569; font-size: 16px;"><strong>Priority:</strong> ${priority}</p>
                    <p style="color: #475569; font-size: 16px;"><strong>Subject:</strong> ${subject}</p>
                    <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
                    <h3 style="color: #1e293b; font-size: 16px;">Message:</h3>
                    <p style="color: #1e293b; font-size: 16px; white-space: pre-wrap; background: #f8fafc; padding: 15px; border-radius: 8px;">${message}</p>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);
        return true;
    } catch (error) {
        console.error('Error sending feedback email:', error);
        return false;
    }
};

const sendMaintenanceEmail = async (email, isOn, maintenanceMessage) => {
    try {
        const subject = isOn ? 'TrustDefend - Scheduled Maintenance Notice' : 'TrustDefend - System is Back Online';
        
        const contentOn = `
            <h2 style="color: #0f172a; text-align: center;">System Maintenance Notice</h2>
            <p style="color: #475569; font-size: 16px; text-align: center;">TrustDefend is currently undergoing scheduled maintenance.</p>
            <div style="background-color: #fffbeb; border: 1px dashed #fcd34d; padding: 20px; text-align: center; margin: 30px 0; border-radius: 8px;">
                <p style="font-size: 16px; font-weight: bold; color: #b45309; margin: 0;">${maintenanceMessage || 'We are upgrading our systems to serve you better.'}</p>
            </div>
            <p style="color: #64748b; font-size: 14px; text-align: center;">You will not be able to log in during this period. We apologize for the inconvenience and thank you for your patience and support!</p>
        `;

        const contentOff = `
            <h2 style="color: #0f172a; text-align: center;">System Restored</h2>
            <p style="color: #475569; font-size: 16px; text-align: center;">The TrustDefend maintenance has been completed.</p>
            <div style="background-color: #f0fdf4; border: 1px dashed #86efac; padding: 20px; text-align: center; margin: 30px 0; border-radius: 8px;">
                <p style="font-size: 16px; font-weight: bold; color: #15803d; margin: 0;">Our website is back online and fully operational.</p>
            </div>
            <p style="color: #64748b; font-size: 14px; text-align: center;">You can now log in and resume your activities. Thank you so much for your patience and support!</p>
        `;

        const mailOptions = {
            from: `"TrustDefend System" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: subject,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 10px;">
                    ${isOn ? contentOn : contentOff}
                    <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 30px 0;" />
                    <p style="color: #94a3b8; font-size: 12px; text-align: center;">&copy; ${new Date().getFullYear()} TrustDefend. All rights reserved.</p>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);
        return true;
    } catch (error) {
        console.error('Error sending maintenance email:', error);
        return false;
    }
};

module.exports = {
    sendOTP,
    sendContactEmail,
    sendPasswordResetEmail,
    sendFeedbackEmail,
    sendMaintenanceEmail
};
