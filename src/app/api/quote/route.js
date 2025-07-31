import { sendMail } from "@/service/mailService";
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const POST = async (req, res) => {
  try {
    const dataBody = await req.json();

    if (dataBody.recaptcha === null || dataBody.recaptcha === undefined) {
      return NextResponse.json(
        { error: "Captcha is required!" },
        { status: 400 }
      );
    }

    const secretKey = process.env.RECAPTCHA_SECRET_KEY;

    try {
      const verificationUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${dataBody.recaptcha}`;

      const response = await fetch(verificationUrl, {
        method: "POST",
      });

      const json = await response.json();

      if (json.success !== true) {
        return NextResponse.json(
          { error: "Captcha verification failed!" },
          { status: 400 }
        );
      }
    } catch (error) {
      return NextResponse.json(
        { error: "Captcha verification failed!" },
        { status: 400 }
      );
    }

    if (dataBody.agreeTerms) {
      const salesUserIds = [31, 25, 28, 35, 8, 29];

      const activityCreation = await fetch(
        "https://deals.nest.net.np/api/activities",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${process.env.DEALS_AUTH_TOKEN}`,
          },
          body: JSON.stringify({
            title: `Quotation Requested By: ${dataBody.fullName}`,
            user_id:
              salesUserIds[Math.floor(Math.random() * salesUserIds.length)],
            due_date: new Date().toJSON(),
            description: `
            Full Name: ${dataBody.fullName} |
            Email: ${dataBody.email} |
            Phone Number: ${dataBody.phoneNumber} |
            Product Interested: ${dataBody.productInterested} |
            Message: ${dataBody.message}
            `,
          }),
        }
      );

      const response = await activityCreation.json();

      const attachment = [
        {
          filename: "Nest Nepal Business Solutions Pvt Ltd.pdf",
          content: Buffer.from(
            fs.readFileSync(
              path.resolve(__dirname, "../../../../../nestcp.pdf")
            )
          ),
        },
      ];

      const mailData = `
      New Quotation Request Received
      <br />
      Full Name: ${dataBody.fullName}
      <br />
      Email: ${dataBody.email}
      <br />
      Phone Number: ${dataBody.phoneNumber}
      <br />
      Product Interested: ${dataBody.productInterested}
      <br />
      Message: ${dataBody.message}
      `;

      await sendMail(
        mailData,
        null,
        "New Quotation Request Received",
        "kushal@nestnepal.com.np"
      );

      sendMail(
        `Dear ${dataBody.fullName},<br /><br />

Thank you for reaching out to us! We have received your quotation request and will get back to you shortly with the details.

In the meantime, we'd love for you to explore Nest Nepal. As a trusted Cloud Service Provider (CSP), we are committed to delivering innovative and reliable solutions that help businesses grow and thrive in the digital world.

<br /><br />
At Nest Nepal, we genuinely care about our customers. Your success is our priority, and our dedicated support team is always here to assist you whenever you need help. If you have any questions or require further assistance, don't hesitate to reach out - we're always happy to help!

<br />
Looking forward to working with you.<br /><br />


Best regards,<br />
Subas Kandel<br />
COO / Enterprise Solutions Expert (SaaS/PaaS)<br />
+977-9815-1111-99 (Sales)
`,
        attachment,
        "We've Just Received Your Quotation Request - Meanwhile, Here's Our Company Profile",
        dataBody.email
      );

      if (!activityCreation.ok) {
        return NextResponse.json(
          { error: "Activity creation failed!", error_details: response },
          { status: 500 }
        );
      }

      return NextResponse.json({
        message: "Quotation request has been sent successfully!",
      });
    }
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
};
