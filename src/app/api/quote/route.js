import { sendMail } from "@/service/mailService";
import { NextResponse } from "next/server";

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
      if (
        dataBody.selectedProduct.category === "gsuite" ||
        dataBody.selectedProduct.category === "zoho" ||
        dataBody.selectedProduct.category === "microsoft"
      ) {
        const mailData = `
        New Quote Request
        <br />
        Customer Details:
        <br />
        Full Name: ${dataBody.fullName}
        <br/>
        Email: ${dataBody.email}
        <br/>
        Phone Number: ${dataBody.phoneNumber}
        <br/>
        Company Name: ${dataBody.companyName}
        <br/>
        Country / Region: ${dataBody.countryRegion}
        <br />
        Additional Info: ${dataBody.additionalInfo}
        <br />
        Number of Users: ${dataBody.noUsers}
        <br/>
        Want to migrate: ${dataBody.wantMigrate ? "yes" : "no"}
        <br/>
        Already has workspace in domain: ${
          dataBody.currentWorkspace ? "yes" : "no"
        }
        <br />
        <br />
        Product Details:
        <br />
        Category: ${dataBody.selectedProduct.category}
        <br/>
        Title: ${dataBody.selectedProduct.title}
        <br/>
        Description: ${dataBody.selectedProduct.description}
        <br/>
        Billing Cycle: ${dataBody.selectedProduct.billingCycle}
    `;
        await sendMail(mailData);
        return NextResponse.json(dataBody);
      } else {
        const mailData = `
        New Quote Request
        <br />
        Customer Details:
        <br />
        Full Name: ${dataBody.fullName}
        Email: ${dataBody.email}
        Phone Number: ${dataBody.phoneNumber}
        Company Name: ${dataBody.companyName}
        Country / Region: ${dataBody.countryRegion}
        <br />
        Additional Info: ${dataBody.additionalInfo}
        <br />
        <br />
        Product Details:
        <br />
        Category: ${dataBody.selectedProduct.category}
        Title: ${dataBody.selectedProduct.title}
        Description: ${dataBody.selectedProduct.description}
        Billing Cycle: ${dataBody.selectedProduct.billingCycle}
    `;
        await sendMail(mailData);
        return NextResponse.json(dataBody);
      }
    }
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
};
