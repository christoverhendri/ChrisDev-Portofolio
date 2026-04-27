import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChrisDev — Christoper Hendri Wijaya",
  description:
    "Data Scientist & AI Engineer. Data obsessed and AI focused — transforming raw information into strategic assets.",
  keywords: ["Data Science", "AI Engineer", "Machine Learning", "NLP", "Christoper Hendri Wijaya"],
  authors: [{ name: "Christoper Hendri Wijaya" }],
  openGraph: {
    title: "ChrisDev — Christoper Hendri Wijaya",
    description: "Data Scientist & AI Engineer portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  );
}
