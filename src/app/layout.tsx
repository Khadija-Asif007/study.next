import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Study Next",
  description: "A modern learning platform for students and developers",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 font-sans">
        {/* Navbar */}
        <nav className="bg-blue-900 text-white p-4 flex justify-between items-center shadow-md">
          <h1 className="text-2xl font-bold">Study Next</h1>
          <div className="space-x-6">
            <Link href="/" className="hover:text-yellow-300">Home</Link>
            <Link href="/about" className="hover:text-yellow-300">About</Link>
            <Link href="/contact" className="hover:text-yellow-300">Contact</Link>
          </div>
        </nav>

        {/* Page Content */}
        <main className="container mx-auto p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-blue-900 text-white text-center py-4 mt-10">
          <p>© 2025 Study Next. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
