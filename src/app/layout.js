import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import HeroBackground3D from "./components/HeroBackground3D"



export const metadata = {
  title: "Cyber Security Portfolio",
  description: "Professional cybersecurity services website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white">
      <HeroBackground3D />
        <Navbar />
        <div className="pt-0"> {/* Push content below navbar */}
          {children}
        </div>
         <BackToTop />
        <Footer />
      </body>
    </html>
  );
}
