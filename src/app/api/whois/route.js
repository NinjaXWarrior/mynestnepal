import { NextResponse } from "next/server";

export const POST = async (req, res) => {
  try {
    const dataBody = await req.json();
    const data = await fetch(
      `https://api.ip2whois.com/v2?key=${process.env.WHOIS_API}&domain=${dataBody["domain"]}`,
      { method: "GET", credentials: "include" }
    );
    const parsedData = await data.json();

    return NextResponse.json(parsedData);
  } catch (err) {
    return NextResponse.json(null, 500);
  }
};
