/**
 * Data layer — Vercel KV in production, local JSON in development.
 *
 * How it works:
 *   - In production (Vercel), set env vars KV_REST_API_URL + KV_REST_API_TOKEN.
 *     Data entered via admin panel is stored in Vercel KV.
 *   - In development (no KV env vars), the app reads from /data/seed.json so
 *     you can run locally without any database setup.
 *
 * Keys used in KV:
 *   "projects"       → Project[]
 *   "education"      → Education[]
 *   "certifications" → Certification[]
 *   "experience"     → Experience[]
 */

import seedData from "@/data/seed.json";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  github: string;
  demo: string;
  featured: boolean;
  category: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  gpa: string;
  description: string;
  achievements: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  credential: string;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
}

// ─── KV helpers ───────────────────────────────────────────────────────────────

const isKVConfigured =
  process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN;

async function kvGet<T>(key: string): Promise<T | null> {
  if (!isKVConfigured) return null;
  const { kv } = await import("@vercel/kv");
  return kv.get<T>(key);
}

async function kvSet<T>(key: string, value: T): Promise<void> {
  if (!isKVConfigured) return;
  const { kv } = await import("@vercel/kv");
  await kv.set(key, value);
}

// ─── Public API ───────────────────────────────────────────────────────────────

export async function getProjects(): Promise<Project[]> {
  const data = await kvGet<Project[]>("projects");
  return data ?? (seedData.projects as Project[]);
}

export async function getEducation(): Promise<Education[]> {
  const data = await kvGet<Education[]>("education");
  return data ?? (seedData.education as Education[]);
}

export async function getCertifications(): Promise<Certification[]> {
  const data = await kvGet<Certification[]>("certifications");
  return data ?? (seedData.certifications as Certification[]);
}

export async function getExperience(): Promise<Experience[]> {
  const data = await kvGet<Experience[]>("experience");
  return data ?? (seedData.experience as Experience[]);
}

export async function saveProjects(projects: Project[]): Promise<void> {
  await kvSet("projects", projects);
}

export async function saveEducation(education: Education[]): Promise<void> {
  await kvSet("education", education);
}

export async function saveCertifications(
  certifications: Certification[]
): Promise<void> {
  await kvSet("certifications", certifications);
}

export async function saveExperience(experience: Experience[]): Promise<void> {
  await kvSet("experience", experience);
}
