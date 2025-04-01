import * as nodemailer from "nodemailer";
import { logger } from "@/utils/logger.util";

export async function sendMail(mailData, attachments, subject, mailTo) {
  var transporter = nodemailer.createTransport({
    host: process.env.NODEMAILER_HOST,
    port: process.env.NODEMAILER_PORT,
    secure: false, // testing
    auth: {
      user: process.env.NODEMAILER_EMAIL,
      pass: process.env.NODEMAILER_PW,
    },
  });

  var mailOptions = {
    from: {
      name: "Sales | Nest Nepal",
      address: process.env.NODEMAILER_EMAIL,
    },
    to: mailTo || process.env.MAIL_TO,
    subject: subject || "Get a Quote Request",
    html: mailData,
    attachments: attachments || [],
  };

  try {
    console.log("Sending email");
    await transporter.sendMail(mailOptions);
    console.log("Success");
  } catch (error) {
    logger.emailLogger(error, mailOptions.from, mailOptions.to);
    console.error("Error sending email:", error); // testing
    throw new Error(error);
  }
}
