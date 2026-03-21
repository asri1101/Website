import type { Metadata } from "next";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anirudh Srikrishna",
  description:
    "Personal website of Anirudh Srikrishna — Stanford EE, agricultural robotics, beekeeper, photographer.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>Anirudh Srikrishna</h1>
        </header>
        <Navigation />
        <main>
          <div className="container">{children}</div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
