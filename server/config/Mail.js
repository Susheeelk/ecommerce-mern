// import nodemailer from 'nodemailer'
// import dotenv from 'dotenv'
// dotenv.config()


// const transporter = nodemailer.createTransport({
//   service: 'gmail',
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
//   connectionTimeout: 10000,
//   greetingTimeout: 10000,
// })

// const sendMail = async (to, otp) => {
//   try {
//     await transporter.sendMail({
//       from: `${process.env.EMAIL_USER}`,
//       to,
//       subject: "Account verification through otp.",
//       html: `<div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6;">
//       <h2 style="color: #075e54;">🔐 Account Verification</h2>

//       <p>Hi there,</p>

//       <p>Your one-time password (OTP) to verify your account is:</p>

//       <h1 style="background: #e0f7fa; color: #000; padding: 10px 20px; display: inline-block; border-radius: 5px; letter-spacing: 2px;">
//         ${otp}
//       </h1>

//       <p><strong>This OTP is valid for the next 5 minutes.</strong> Please do not share this code with anyone.</p>

//       <p>If you didn’t request this OTP, please ignore this email.</p>

//       <p style="margin-top: 20px;">Thanks & Regards,<br/>Food app teams</p>

//       <hr style="margin: 30px 0;" />

//       <small style="color: #777;">This is an automated message. Please do not reply.</small>
//     </div>`
//     })
//   } catch (error) {
//     console.log("email send error", error.message)
//   }
// }

// export default sendMail


// ye code resend wala h
import { Resend } from "resend";
import dotenv from "dotenv";
dotenv.config();

const resend = new Resend(process.env.RESEND_API_KEY);

/**
 * sendOtpEmail - sends OTP HTML via Resend
 * returns the Resend response data (message id etc)
 */
const sendMail = async (to, otp) => {
  const html = `<div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6;">
      <h2 style="color: #075e54;">🔐 Account Verification</h2>
      <p>Hi there,</p>
      <p>Your one-time password (OTP) to verify your account is:</p>
      <h1 style="background: #e0f7fa; color: #000; padding: 10px 20px; display: inline-block; border-radius: 5px; letter-spacing: 2px;">
        ${otp}
      </h1>
      <p><strong>This OTP is valid for the next 5 minutes.</strong> Please do not share this code with anyone.</p>
      <p>If you didn’t request this OTP, please ignore this email.</p>
      <p style="margin-top: 20px;">Thanks & Regards,<br/>Quickcart App teams</p>
      <hr style="margin: 30px 0;" />
      <small style="color: #777;">This is an automated message. Please do not reply.</small>
    </div>`;

  const { data, error } = await resend.emails.send({
    from: "Quickcart App <no-reply@quikcart.shop>", // use your verified domain/email
    to,
    subject: "Account verification through OTP",
    html,
  });

  if (error) {
    // resend returns errors in this field; throw for upstream handling
    throw new Error(error.message || "Failed to send OTP via Resend");
  }
  return data; // contains id e.g. { id: "uuid..." }
};


export default sendMail



// yaha se mailtrap hoga
// import nodemailer from 'nodemailer';
// import dotenv from 'dotenv';
// dotenv.config();

// Mailtrap configuration
// const transporter = nodemailer.createTransport({
//   host: process.env.MAILTRAP_HOST, // e.g., "smtp.mailtrap.io"
//   port: process.env.MAILTRAP_PORT, // usually 2525
//   auth: {
//     user: process.env.MAILTRAP_USER,
//     pass: process.env.MAILTRAP_PASS,
//   },
// });

// const sendMail = async (to, otp) => {
//   try {
//     await transporter.sendMail({
//       from: `"Food App" <${process.env.MAILTRAP_USER}>`,
//       to, // recipient email
//       subject: "Account verification through OTP",
//       html: `<div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6;">
//         <h2 style="color: #075e54;">🔐 Account Verification</h2>
//         <p>Hi there,</p>
//         <p>Your one-time password (OTP) to verify your account is:</p>
//         <h1 style="background: #e0f7fa; color: #000; padding: 10px 20px; display: inline-block; border-radius: 5px; letter-spacing: 2px;">
//           ${otp}
//         </h1>
//         <p><strong>This OTP is valid for the next 5 minutes.</strong> Please do not share this code with anyone.</p>
//         <p>If you didn’t request this OTP, please ignore this email.</p>
//         <p style="margin-top: 20px;">Thanks & Regards,<br/>Food App Team</p>
//         <hr style="margin: 30px 0;" />
//         <small style="color: #777;">This is an automated message. Please do not reply.</small>
//       </div>`,
//     });

//     console.log(`OTP email sent successfully to ${to}`);
//   } catch (err) {
//     console.error("Error sending email:", err);
//   }
// };

// export default sendMail;
