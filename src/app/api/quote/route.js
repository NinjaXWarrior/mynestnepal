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
      const salesUserIds = [25, 28, 8, 23, 12, 4];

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
            due_date: new Date(
              new Date().getFullYear(),
              new Date().getMonth(),
              new Date().getDate() + 1
            ).toJSON(),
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
          filename: "company_profile.pdf",
          content: Buffer.from(
            fs.readFileSync(
              path.resolve(__dirname, "../../../../../nestcp.pdf")
            )
          ),
        },
      ];

      sendMail(
        `Please find the attached company profile.`,
        attachment,
        "Company Profile - Nest Nepal",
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
