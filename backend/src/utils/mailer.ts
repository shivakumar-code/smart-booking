import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export const sendPasswordRecoveryEmail = async (to: string, token: string) => {
    const recoveryUrl = `${process.env.FRONTEND_URL}/recover-password?token=${token}`;
    const mailOptions = {
        from: process.env.SMTP_FROM,
        to,
        subject: 'Password Recovery',
        text: `You requested a password recovery. Click the link to reset your password: ${recoveryUrl}`,
        html: `<p>You requested a password recovery. Click the link to reset your password: <a href="${recoveryUrl}">Reset Password</a></p>`,
    };

    try {
        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error('Error sending email:', error);
        throw new Error('Could not send password recovery email');
    }
};