import type { Metadata } from "next";
import "./globals.css";
import CursorLoader from "@/components/CursorLoader";

export const metadata: Metadata = {
  title: "ChrisDev — Christoper Hendri Wijaya",
  description: "Data Scientist & AI Engineer. Transforming raw information into strategic assets.",
  keywords: ["Data Science", "AI Engineer", "Machine Learning", "NLP", "Christoper Hendri Wijaya"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="module"
          src="https://unpkg.com/@splinetool/viewer@1.9.82/build/spline-viewer.js"
          async
        />
      </head>
      <body style={{ background: "#06060A", color: "#E8E8F0" }}>
        <CursorLoader />
        {children}
      </body>
    </html>
  );
}
