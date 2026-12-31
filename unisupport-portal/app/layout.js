// app/layout.js
import "./globals.css";

export const metadata = {
  title: "UniSupport Portal | Student Grievance & Help System",
  description: "Online Student Grievance & Help Portal built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-slate-950 text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}