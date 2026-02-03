import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Organization & Team Management",
  description: "Manage your organization and team with ease",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-geist bg-light-wash min-h-screen">
        <main className="p-8">
          {children}
        </main>
      </body>
    </html>
  );
}
