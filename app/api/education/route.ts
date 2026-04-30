import { NextRequest, NextResponse } from "next/server";
import { getEducation, saveEducation } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  const education = await getEducation();
  return NextResponse.json(education);
}

export async function POST(req: NextRequest) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const education = await getEducation();

  const newEdu = {
    id: Date.now().toString(),
    institution: body.institution ?? "",
    degree: body.degree ?? "",
    period: body.period ?? "",
    gpa: body.gpa ?? "",
    description: body.description ?? "",
    achievements: body.achievements ?? [],
  };

  await saveEducation([...education, newEdu]);
  return NextResponse.json(newEdu, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await req.json();
  const education = await getEducation();
  await saveEducation(education.filter((e) => e.id !== id));
  return NextResponse.json({ success: true });
}
