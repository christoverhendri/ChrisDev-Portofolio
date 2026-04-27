import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { getProjects, getEducation, getCertifications } from "@/lib/db";
import AdminForm from "@/components/AdminForm";

export default async function AdminDashboard() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) redirect("/admin");

  const [projects, education, certifications] = await Promise.all([
    getProjects(),
    getEducation(),
    getCertifications(),
  ]);

  return (
    <AdminForm
      initialProjects={projects}
      initialEducation={education}
      initialCertifications={certifications}
    />
  );
}
