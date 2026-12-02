import nodemailer from 'nodemailer';
import { EMAIL_FROM, EMAIL_HOST, EMAIL_PASS, EMAIL_PORT, EMAIL_USER } from '../config/env.js';

export const sendVerificationEmail = async (toEmail: string, verificationUrl: string) => {
  const transporter = nodemailer.createTransport({
    host: EMAIL_HOST || 'smtp.gmail.com',
    port: Number(EMAIL_PORT),
    secure: true,
    auth: {
      user: EMAIL_USER || '',
      pass: EMAIL_PASS || '',
    },
  });

  const mailOptions = {
    from: `"SCILAND Platform" <${EMAIL_FROM}>`,
    to: toEmail,
    subject: 'Verify Your Email Address',
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Welcome to the Science Land!</h2>
        <p>Please click the button below to verify your email address and activate your account:</p>
        <a href="${verificationUrl}" style="background-color: #4F46E5; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Verify Email</a>
        <p>If you did not request this, please ignore this email.</p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};