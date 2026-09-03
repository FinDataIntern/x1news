import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/app/components/header";
import { DemoProvider } from "@/app/components/demo-provider";

export const metadata: Metadata = {
  title: "x1news | Research Operations Demo",
  description: "A local-first equity research workflow portfolio demo.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <DemoProvider>
          <Header />
          <main>{children}</main>
        </DemoProvider>
      </body>
    </html>
  );
}
