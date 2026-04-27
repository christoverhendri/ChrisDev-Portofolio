import { NextRequest, NextResponse } from "next/server";
import { getProjects, saveProjects } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  const projects = await getProjects();
  return NextResponse.json(projects);
}

export async function POST(req: NextRequest) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const projects = await getProjects();

  const newProject = {
    id: Date.now().toString(),
    title: body.title ?? "",
    description: body.description ?? "",
    tags: body.tags ?? [],
    github: body.github ?? "",
    demo: body.demo ?? "",
    featured: body.featured ?? false,
    category: body.category ?? "Machine Learning",
  };

  await saveProjects([...projects, newProject]);
  return NextResponse.json(newProject, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await req.json();
  const projects = await getProjects();
  await saveProjects(projects.filter((p) => p.id !== id));
  return NextResponse.json({ success: true });
}
