import { JetBrains_Mono } from "next/font/google";
import Navbar from "./components/navigation";
import "./globals.css";

const mono = JetBrains_Mono({ subsets: ["latin"] });

export const metadata = {
  title: "Ruturaj Ghadge | Full Stack Developer",
  description: "Portfolio of Ruturaj Ghadge, a full stack developer building web apps with React, Next.js and Node.js.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={mono.className}>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}