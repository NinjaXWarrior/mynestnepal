// import { NextResponse } from "next/server";

// export const GET = async (req, res) => {
//   try {
//     const products = await fetch(
//       `https://myaccount.nestwebhost.com/includes/api.php?timestamp=${Date.now()}`,
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/x-www-form-urlencoded",
//         },
//         body: new URLSearchParams({
//           action: "GetProducts",
//           username: "sg08041IWSUSu8h2VPPWWYyOHNbxZGfo",
//           password: "XnSp6ePEj5XVEWzaaiKOD9kLNGGa3lMQ",
//           responsetype: "json",
//         }),
//       },
//     ).catch((error) => {
//       console.error("Error:", error);
//     });

//     const data = await products.json();

//     if (data.result == "error") {
//       console.log(data.message);
//       return NextResponse.json(data.message);
//     }

//     return NextResponse.json(data.products.product);
//     // return NextResponse.json(data);
//   } catch (err) {
//     return NextResponse.json(null, 500);
//   }
// };
