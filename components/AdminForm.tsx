"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FolderOpen,
  GraduationCap,
  Award,
  Plus,
  Trash2,
  LogOut,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import type { Project, Education, Certification } from "@/lib/db";

type Tab = "project" | "education" | "certification";

type Props = {
  initialProjects: Project[];
  initialEducation: Education[];
  initialCertifications: Certification[];
};

function Toast({ msg, type }: { msg: string; type: "success" | "error" }) {
  return (
    <div
      className={`fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-sm text-sm font-medium shadow-xl border animate-fade-in ${
        type === "success"
          ? "bg-[#111] border-[#D4AF37]/40 text-[#D4AF37]"
          : "bg-[#111] border-red-500/40 text-red-400"
      }`}
    >
      {type === "success" ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
      {msg}
    </div>
  );
}

export default function AdminForm({ initialProjects, initialEducation, initialCertifications }: Props) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("project");
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);
  const [loading, setLoading] = useState(false);

  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [education, setEducation] = useState<Education[]>(initialEducation);
  const [certifications, setCertifications] = useState<Certification[]>(initialCertifications);

  /* Project form state */
  const [pForm, setPForm] = useState({
    title: "", description: "", tags: "", github: "", demo: "",
    featured: false, category: "Machine Learning",
  });

  /* Education form state */
  const [eForm, setEForm] = useState({
    institution: "", degree: "", period: "", gpa: "", description: "", achievements: "",
  });

  /* Certification form state */
  const [cForm, setCForm] = useState({
    title: "", issuer: "", date: "", category: "AI", credential: "",
  });

  const showToast = (msg: string, type: "success" | "error") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  /* ── Logout ────────────────────────────────────────────────────────── */
  const handleLogout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    router.push("/admin");
  };

  /* ── Project handlers ─────────────────────────────────────────────── */
  const submitProject = async () => {
    if (!pForm.title.trim()) return showToast("Title is required", "error");
    setLoading(true);
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...pForm, tags: pForm.tags.split(",").map((t) => t.trim()).filter(Boolean) }),
    });
    if (res.ok) {
      const newP = await res.json();
      setProjects((prev) => [...prev, newP]);
      setPForm({ title: "", description: "", tags: "", github: "", demo: "", featured: false, category: "Machine Learning" });
      showToast("Project added!", "success");
    } else showToast("Failed to save", "error");
    setLoading(false);
  };

  const deleteProject = async (id: string) => {
    const res = await fetch("/api/projects", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      showToast("Deleted", "success");
    }
  };

  /* ── Education handlers ────────────────────────────────────────────── */
  const submitEdu = async () => {
    if (!eForm.institution.trim()) return showToast("Institution is required", "error");
    setLoading(true);
    const res = await fetch("/api/education", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...eForm, achievements: eForm.achievements.split(",").map((a) => a.trim()).filter(Boolean) }),
    });
    if (res.ok) {
      const newE = await res.json();
      setEducation((prev) => [...prev, newE]);
      setEForm({ institution: "", degree: "", period: "", gpa: "", description: "", achievements: "" });
      showToast("Education added!", "success");
    } else showToast("Failed to save", "error");
    setLoading(false);
  };

  const deleteEdu = async (id: string) => {
    const res = await fetch("/api/education", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setEducation((prev) => prev.filter((e) => e.id !== id));
      showToast("Deleted", "success");
    }
  };

  /* ── Certification handlers ────────────────────────────────────────── */
  const submitCert = async () => {
    if (!cForm.title.trim()) return showToast("Title is required", "error");
    setLoading(true);
    const res = await fetch("/api/certifications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cForm),
    });
    if (res.ok) {
      const newC = await res.json();
      setCertifications((prev) => [...prev, newC]);
      setCForm({ title: "", issuer: "", date: "", category: "AI", credential: "" });
      showToast("Certification added!", "success");
    } else showToast("Failed to save", "error");
    setLoading(false);
  };

  const deleteCert = async (id: string) => {
    const res = await fetch("/api/certifications", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setCertifications((prev) => prev.filter((c) => c.id !== id));
      showToast("Deleted", "success");
    }
  };

  /* ── Shared input style ────────────────────────────────────────────── */
  const inputCls = "w-full bg-[#0A0A0A] border border-[#2a2a2a] text-white placeholder-white/20 px-3 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#D4AF37]/50 transition-colors";
  const labelCls = "block text-white/40 text-xs uppercase tracking-wider mb-1.5";

  const tabs: { id: Tab; icon: typeof FolderOpen; label: string; count: number }[] = [
    { id: "project", icon: FolderOpen, label: "Project", count: projects.length },
    { id: "education", icon: GraduationCap, label: "Education", count: education.length },
    { id: "certification", icon: Award, label: "Certification", count: certifications.length },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {toast && <Toast msg={toast.msg} type={toast.type} />}

      {/* Top bar */}
      <div className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#2a2a2a]">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-serif text-base gold-text font-bold">ChrisDev</span>
            <span className="text-white/20 text-xs">/ Admin</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="/" target="_blank" className="text-white/30 text-xs hover:text-white/60 transition-colors">
              View site →
            </a>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-white/30 hover:text-red-400 text-xs transition-colors"
            >
              <LogOut size={13} />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* Heading */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl text-white mb-1">Dashboard</h1>
          <p className="text-white/30 text-sm">Kelola konten portofoliomu dari sini.</p>
        </div>

        {/* Tab switcher */}
        <div className="flex gap-2 mb-8 border-b border-[#2a2a2a] pb-0">
          {tabs.map(({ id, icon: Icon, label, count }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-2 px-5 py-3 text-sm border-b-2 transition-all duration-200 -mb-px ${
                tab === id
                  ? "border-[#D4AF37] text-[#D4AF37]"
                  : "border-transparent text-white/30 hover:text-white/60"
              }`}
            >
              <Icon size={14} />
              {label}
              <span className={`text-xs px-1.5 py-0.5 rounded-sm ${tab === id ? "bg-[#D4AF37]/15 text-[#D4AF37]" : "bg-[#2a2a2a] text-white/30"}`}>
                {count}
              </span>
            </button>
          ))}
        </div>

        {/* ── PROJECT TAB ──────────────────────────────────────────────────── */}
        {tab === "project" && (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Form */}
            <div className="p-6 bg-[#111] border border-[#2a2a2a] rounded-sm">
              <h2 className="font-serif text-lg text-white mb-6 flex items-center gap-2">
                <Plus size={16} className="text-[#D4AF37]" /> Add Project
              </h2>
              <div className="space-y-4">
                <div>
                  <label className={labelCls}>Title *</label>
                  <input className={inputCls} placeholder="Alzheimer's MRI Detection" value={pForm.title} onChange={(e) => setPForm({ ...pForm, title: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Description</label>
                  <textarea className={`${inputCls} h-24 resize-none`} placeholder="Deskripsi project..." value={pForm.description} onChange={(e) => setPForm({ ...pForm, description: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>Category</label>
                    <select className={inputCls} value={pForm.category} onChange={(e) => setPForm({ ...pForm, category: e.target.value })}>
                      {["Machine Learning", "Computer Vision", "NLP", "Time Series", "Statistics"].map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center gap-2 cursor-pointer pb-2.5">
                      <input type="checkbox" checked={pForm.featured} onChange={(e) => setPForm({ ...pForm, featured: e.target.checked })} className="accent-[#D4AF37]" />
                      <span className="text-white/50 text-sm">Featured</span>
                    </label>
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Tags (comma separated)</label>
                  <input className={inputCls} placeholder="Python, CNN, PyTorch" value={pForm.tags} onChange={(e) => setPForm({ ...pForm, tags: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>GitHub URL</label>
                  <input className={inputCls} placeholder="https://github.com/..." value={pForm.github} onChange={(e) => setPForm({ ...pForm, github: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Demo URL (optional)</label>
                  <input className={inputCls} placeholder="https://..." value={pForm.demo} onChange={(e) => setPForm({ ...pForm, demo: e.target.value })} />
                </div>
                <button onClick={submitProject} disabled={loading} className="w-full bg-[#D4AF37] text-black font-medium text-sm py-3 rounded-sm hover:bg-[#C9A227] transition-colors disabled:opacity-50">
                  {loading ? "Saving..." : "Add Project"}
                </button>
              </div>
            </div>

            {/* List */}
            <div>
              <h2 className="font-serif text-lg text-white mb-4">Existing Projects ({projects.length})</h2>
              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
                {projects.map((p) => (
                  <div key={p.id} className="flex items-start gap-3 p-4 bg-[#111] border border-[#2a2a2a] rounded-sm">
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{p.title}</p>
                      <p className="text-[#D4AF37]/60 text-xs mt-0.5">{p.category} {p.featured && "· Featured"}</p>
                    </div>
                    <button onClick={() => deleteProject(p.id)} className="text-white/20 hover:text-red-400 transition-colors flex-shrink-0 mt-0.5">
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── EDUCATION TAB ────────────────────────────────────────────────── */}
        {tab === "education" && (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="p-6 bg-[#111] border border-[#2a2a2a] rounded-sm">
              <h2 className="font-serif text-lg text-white mb-6 flex items-center gap-2">
                <Plus size={16} className="text-[#D4AF37]" /> Add Education
              </h2>
              <div className="space-y-4">
                <div>
                  <label className={labelCls}>Institution *</label>
                  <input className={inputCls} placeholder="Universitas Airlangga" value={eForm.institution} onChange={(e) => setEForm({ ...eForm, institution: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Degree / Program</label>
                  <input className={inputCls} placeholder="B.Sc. Data Science Technology" value={eForm.degree} onChange={(e) => setEForm({ ...eForm, degree: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>Period</label>
                    <input className={inputCls} placeholder="2024 – Present" value={eForm.period} onChange={(e) => setEForm({ ...eForm, period: e.target.value })} />
                  </div>
                  <div>
                    <label className={labelCls}>GPA</label>
                    <input className={inputCls} placeholder="3.85 / 4.00" value={eForm.gpa} onChange={(e) => setEForm({ ...eForm, gpa: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Description</label>
                  <textarea className={`${inputCls} h-20 resize-none`} placeholder="Fokus pada..." value={eForm.description} onChange={(e) => setEForm({ ...eForm, description: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Achievements (comma separated)</label>
                  <input className={inputCls} placeholder="GPA 3.85/4.00, OSN Math" value={eForm.achievements} onChange={(e) => setEForm({ ...eForm, achievements: e.target.value })} />
                </div>
                <button onClick={submitEdu} disabled={loading} className="w-full bg-[#D4AF37] text-black font-medium text-sm py-3 rounded-sm hover:bg-[#C9A227] transition-colors disabled:opacity-50">
                  {loading ? "Saving..." : "Add Education"}
                </button>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-lg text-white mb-4">Existing Education ({education.length})</h2>
              <div className="space-y-3">
                {education.map((e) => (
                  <div key={e.id} className="flex items-start gap-3 p-4 bg-[#111] border border-[#2a2a2a] rounded-sm">
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium">{e.institution}</p>
                      <p className="text-[#D4AF37]/60 text-xs mt-0.5">{e.degree} · {e.period}</p>
                    </div>
                    <button onClick={() => deleteEdu(e.id)} className="text-white/20 hover:text-red-400 transition-colors flex-shrink-0">
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── CERTIFICATION TAB ────────────────────────────────────────────── */}
        {tab === "certification" && (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="p-6 bg-[#111] border border-[#2a2a2a] rounded-sm">
              <h2 className="font-serif text-lg text-white mb-6 flex items-center gap-2">
                <Plus size={16} className="text-[#D4AF37]" /> Add Certification
              </h2>
              <div className="space-y-4">
                <div>
                  <label className={labelCls}>Title *</label>
                  <input className={inputCls} placeholder="AWS Machine Learning Specialty" value={cForm.title} onChange={(e) => setCForm({ ...cForm, title: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Issuer</label>
                  <input className={inputCls} placeholder="Amazon Web Services" value={cForm.issuer} onChange={(e) => setCForm({ ...cForm, issuer: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>Date</label>
                    <input className={inputCls} placeholder="2025" value={cForm.date} onChange={(e) => setCForm({ ...cForm, date: e.target.value })} />
                  </div>
                  <div>
                    <label className={labelCls}>Category</label>
                    <select className={inputCls} value={cForm.category} onChange={(e) => setCForm({ ...cForm, category: e.target.value })}>
                      {["AI", "Data Science", "Competition", "Other"].map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Credential URL (optional)</label>
                  <input className={inputCls} placeholder="https://..." value={cForm.credential} onChange={(e) => setCForm({ ...cForm, credential: e.target.value })} />
                </div>
                <button onClick={submitCert} disabled={loading} className="w-full bg-[#D4AF37] text-black font-medium text-sm py-3 rounded-sm hover:bg-[#C9A227] transition-colors disabled:opacity-50">
                  {loading ? "Saving..." : "Add Certification"}
                </button>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-lg text-white mb-4">Existing Certifications ({certifications.length})</h2>
              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
                {certifications.map((c) => (
                  <div key={c.id} className="flex items-start gap-3 p-4 bg-[#111] border border-[#2a2a2a] rounded-sm">
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium">{c.title}</p>
                      <p className="text-[#D4AF37]/60 text-xs mt-0.5">{c.issuer} · {c.date}</p>
                    </div>
                    <button onClick={() => deleteCert(c.id)} className="text-white/20 hover:text-red-400 transition-colors flex-shrink-0">
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
