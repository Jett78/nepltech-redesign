import moment from "moment";
import { NextResponse } from "next/server";

const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf-4VAmQ8tNxUPsm7S3LJNt_ojjdft0Jph7PqNmBdFJaphYww/formResponse";

const GOOGLE_FORM_FIELDS = {
  message: "entry.1215277831",
  course: "entry.929814183",
  startDate: "entry.956435726",
  email: "entry.2075049037",
  address: "entry.932541647",
  name: "entry.2094525627",
  phone: "entry.1783940494",
};

const FBZX_VALUE = "-8624828195072722956";
export async function POST(req: Request) {
  try {
    const body = await req.json();

    const formData = new URLSearchParams();
    formData.append(GOOGLE_FORM_FIELDS.name, body.name);
    formData.append(GOOGLE_FORM_FIELDS.email, body.email ?? "");
    formData.append(GOOGLE_FORM_FIELDS.phone, body.phone);
    formData.append(GOOGLE_FORM_FIELDS.address, body.address);
    formData.append(GOOGLE_FORM_FIELDS.course, body.course);
    formData.append(
      GOOGLE_FORM_FIELDS.startDate,
      moment(body.startDate, "MM/DD/YYYY").format("MM-DD-YYYY"),
    );

    formData.append(GOOGLE_FORM_FIELDS.message, body.message ?? "");
    formData.append("fbzx", FBZX_VALUE);

    // 🔑 IGNORE RESPONSE COMPLETELY
    await fetch(GOOGLE_FORM_URL, {
      method: "POST",
      body: formData,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Google Form submit error:", error);
    return NextResponse.json(
      { success: false, error: "Submission failed" },
      { status: 500 },
    );
  }
}
