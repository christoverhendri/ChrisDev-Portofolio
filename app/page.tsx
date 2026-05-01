import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import ExperienceSection from "@/components/Experience";
import EducationSection from "@/components/Education";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import {
  getProjects,
  getEducation,
  getCertifications,
  getExperience,
} from "@/lib/db";

// Revalidate data every 60 seconds so admin changes appear quickly
export const revalidate = 60;

export default async function Home() {
  const [projects, education, certifications, experience] = await Promise.all([
    getProjects(),
    getEducation(),
    getCertifications(),
    getExperience(),
  ]);

  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Projects projects={projects} />
      <ExperienceSection experience={experience} />
      <EducationSection education={education} />
      <Certifications certifications={certifications} />
      <Contact />
    </main>
  );
}
