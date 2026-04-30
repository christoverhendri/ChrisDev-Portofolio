import { NextRequest, NextResponse } from "next/server";
import { getCertifications, saveCertifications } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  const certs = await getCertifications();
  return NextResponse.json(certs);
}

export async function POST(req: NextRequest) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const certs = await getCertifications();

  const newCert = {
    id: Date.now().toString(),
    title: body.title ?? "",
    issuer: body.issuer ?? "",
    date: body.date ?? "",
    category: body.category ?? "Other",
    credential: body.credential ?? "",
  };

  await saveCertifications([...certs, newCert]);
  return NextResponse.json(newCert, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await req.json();
  const certs = await getCertifications();
  await saveCertifications(certs.filter((c) => c.id !== id));
  return NextResponse.json({ success: true });
}
