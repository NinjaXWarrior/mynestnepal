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
        const html = `
        <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Form Submission</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background-color: #f4f4f4;
          margin: 0;
          padding: 0;
        }
    
        .container {
          max-width: 600px;
          margin: 20px auto;
          background-color: #ffffff;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }
    
        h2 {
          color: #333;
        }
    
        p {
          color: #555;
        }
    
        footer {
          margin-top: 20px;
          padding-top: 10px;
          border-top: 1px solid #ddd;
          text-align: center;
          color: #777;
        }
      </style>
    </head>
    <body>
    
      <div class="container">
        <h2>New Quote Request</h2>
        <br />
        <h4>Customer Details:</h4>
        <p><strong>Full Name:</strong> ${dataBody.fullName}</p>
        <p><strong>Email:</strong> ${dataBody.email}</p>
        <p><strong>Phone Number:</strong> ${dataBody.phoneNumber}</p>
        <p><strong>Company Name:</strong> ${dataBody.companyName}</p>
        <p><strong>Country / Region:</strong> ${dataBody.countryRegion}</p>
        <p><strong>Number of Users:</strong> ${dataBody.noUsers}</p>
        <p><strong>Want to migrate:</strong> ${
          dataBody.wantMigrate ? "yes" : "no"
        }</p>
        <p><strong>Already has workspace in domain:</strong> ${
          dataBody.currentWorkspace ? "yes" : "no"
        }</p>
        <br />
        <br />
        <h4>Product Details:</h4>
        <p><strong>Category:</strong> ${dataBody.selectedProduct.category}</p>
        <p><strong>Title:</strong> ${dataBody.selectedProduct.title}</p>
        <p><strong>Description:</strong> ${
          dataBody.selectedProduct.description
        }</p>
        <p><strong>Billing Cycle:</strong> ${
          dataBody.selectedProduct.billingCycle
        }</p>
      </div>
    
      <footer>
        <p>This email was sent via your website's contact form.</p>
      </footer>
    
    </body>
    </html>
    `;
        await sendMail(html);
        return NextResponse.json(dataBody);
      } else {
        const html = `
        <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Form Submission</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background-color: #f4f4f4;
          margin: 0;
          padding: 0;
        }
    
        .container {
          max-width: 600px;
          margin: 20px auto;
          background-color: #ffffff;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }
    
        h2 {
          color: #333;
        }
    
        p {
          color: #555;
        }
    
        footer {
          margin-top: 20px;
          padding-top: 10px;
          border-top: 1px solid #ddd;
          text-align: center;
          color: #777;
        }
      </style>
    </head>
    <body>
    
      <div class="container">
        <h2>New Quote Request</h2>
        <br />
        <h4>Customer Details:</h4>
        <p><strong>Full Name:</strong> ${dataBody.fullName}</p>
        <p><strong>Email:</strong> ${dataBody.email}</p>
        <p><strong>Phone Number:</strong> ${dataBody.phoneNumber}</p>
        <p><strong>Company Name:</strong> ${dataBody.companyName}</p>
        <p><strong>Country / Region:</strong> ${dataBody.countryRegion}</p>
        <br />
        <br />
        <h4>Product Details:</h4>
        <p><strong>Category:</strong> ${dataBody.selectedProduct.category}</p>
        <p><strong>Title:</strong> ${dataBody.selectedProduct.title}</p>
        <p><strong>Description:</strong> ${dataBody.selectedProduct.description}</p>
        <p><strong>Billing Cycle:</strong> ${dataBody.selectedProduct.billingCycle}</p>
      </div>
    
      <footer>
        <p>This email was sent via your website's contact form.</p>
      </footer>
    
    </body>
    </html>
    `;
        await sendMail(html);
        return NextResponse.json(dataBody);
      }
    }
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
};
