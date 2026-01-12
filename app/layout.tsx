import type { Metadata } from "next";
import "./globals.css";
import NavBar from "./component/NavBar"
import Footer from "./component/Footer"
export const metadata: Metadata = {
  title: "QuizMaster",
  description: "Test your knowledge with fun and interactive quizzes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-bg text-text-dark min-h-screen flex flex-col">
        {/* Navbar */}
        <NavBar />

        {/* Main Content */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
