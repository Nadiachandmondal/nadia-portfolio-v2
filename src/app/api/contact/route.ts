
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !message.trim()
    ) {
      return NextResponse.json(
        { error: "Please fill in all fields correctly." },
        { status: 400 }
      );
    }

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      return NextResponse.json(
        { error: "Contact service is not configured." },
        { status: 500 }
      );
    }

    const response = await fetch(
      "https://api.web3forms.com/submit",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: "New Message from NADIA.DEV Portfolio",
          from_name: "NADIA.DEV Portfolio",
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
        cache: "no-store",
      }
    );

    const responseText = await response.text();

console.log("Web3Forms HTTP Status:", response.status);
console.log("Web3Forms Response:", responseText.slice(0, 500));

let result: {
  success?: boolean;
  message?: string;
} = {};

try {
  result = JSON.parse(responseText);
} catch {
  return NextResponse.json(
    {
      error: "Email service returned an invalid response.",
    },
    { status: 502 }
  );
}

    if (!response.ok || !result.success) {
      console.error("Web3Forms Error:", result);

      return NextResponse.json(
        { error: "Unable to send your message. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Message sent successfully!",
    });
  } catch (error) {
    console.error("Contact API Error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
