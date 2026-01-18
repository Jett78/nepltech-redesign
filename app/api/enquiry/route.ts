import moment from "moment";
import { NextResponse } from "next/server";

const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSc_baJnBMngjrwDDw4c_4E1rElFPRyEpEslvlLhF8txorbM7g/formResponse";

const GOOGLE_FORM_FIELDS = {
  message: "entry.113185252",
  course: "entry.569589757",
  startDate: "entry.589388292",
  email: "entry.1403474645",
  address: "entry.1459049989",
  name: "entry.1951398818",
  phone: "entry.2114353469",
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
