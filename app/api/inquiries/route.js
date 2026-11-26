import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Inquiry from "@/models/Inquiry";
import { validateInquiry } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  const { data, errors, valid } = validateInquiry(body);
  if (!valid) {
    return NextResponse.json(
      { success: false, message: "Please correct the highlighted fields.", errors },
      { status: 422 }
    );
  }

  try {
    await connectDB();
    const inquiry = await Inquiry.create(data);
    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your inquiry has been received.",
        id: inquiry._id.toString(),
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[inquiries] database error:", err.message);
    return NextResponse.json(
      {
        success: false,
        message: "We couldn't save your inquiry right now. Please try again shortly.",
      },
      { status: 503 }
    );
  }
}
