import { sendMail } from "@/service/mailService";
import { NextResponse } from "next/server";

export const POST = async (req, res) => {
  try {
    const formData = await req.formData();

    const file = formData.get("file");

    const cover = formData.get("coverLetter");

    if (!file) {
      return NextResponse.json(
        { message: "File is required" },
        { status: 400 }
      );
    }

    const attachment = [
      {
        filename: "cv_" + file.name,
        content: Buffer.from(await file.arrayBuffer()),
      },
      {
        filename: "cover_" + cover.name,
        content: Buffer.from(await cover.arrayBuffer()),
      },
    ];

    const mailData = `
      New Job Application
      <br />
      Applicant Details:
      <br />
      Full Name: ${formData.get("fullName")}
      <br />
      Email: ${formData.get("email")}
      <br />
      Phone Number: ${formData.get("phoneNumber")}
      <br />
      Country / Region: ${formData.get("countryRegion")}
    `;

    try {
      await sendMail(
        mailData,
        attachment,
        `New Job Application - ${formData.get("job")}`,
        "hr@nestnepal.com.np"
      );
      return NextResponse.json({ message: "Job applied successfully !" });
    } catch (error) {
      return NextResponse.json(
        { message: "Error sending email" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error applying for job:", error);
    return NextResponse.json(
      { message: "Error applying for job" },
      { status: 500 }
    );
  }
};

export default POST;
