import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TenantProvider } from "@/lib/tenant-context";
import { fetchTenant } from "@/lib/tenant";
import { headers } from "next/headers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Salla Clone Demo",
  description: "A demo project for Salla Clone",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const subdomain = headersList.get("x-subdomain");

  let tenant = null;
  let error = null;

  if (subdomain) {
    tenant = await fetchTenant(subdomain);
    if (!tenant) {
      error = "Tenant not found";
    }
  }

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <TenantProvider tenant={tenant} loading={false} error={error}>
          {children}
        </TenantProvider>
      </body>
    </html>
  );
}
