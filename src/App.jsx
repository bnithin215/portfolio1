import { useState, useEffect } from "react";
import { Phone, Mail, MapPin, Moon, Sun } from "lucide-react";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="font-sans scroll-smooth bg-gradient-to-b from-blue-50 to-white dark:from-gray-950 dark:to-gray-900 dark:text-gray-200 transition duration-300">

      {/* NAVBAR */}
      <header className="fixed w-full z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-100 dark:border-gray-800 shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

          {/* Logo with Image */}
          <div className="flex items-center gap-3">
            <img
              src="/profile.jpg"
              alt="Logo"
              className="w-9 h-9 rounded-full object-cover border border-primary shadow-sm"
            />
            <span className="font-semibold text-primary text-lg">
              Enkani Sowmya
            </span>
          </div>

          <nav className="hidden md:flex gap-10 text-sm font-medium text-gray-600 dark:text-gray-300">
            <a href="#about" className="hover:text-primary transition">About</a>
            <a href="#experience" className="hover:text-primary transition">Experience</a>
            <a href="#competencies" className="hover:text-primary transition">Competencies</a>
            <a href="#contact" className="hover:text-primary transition">Contact</a>
          </nav>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-primary"
          >
            {darkMode ? <Sun size={20}/> : <Moon size={20}/>}
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="pt-40 pb-28">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">

          {/* LEFT CONTENT */}
          <div>
            <p className="text-primary font-medium tracking-wide uppercase text-sm">
              Cardiology Department Professional
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">
              Diploma Cardiology Technician
            </h1>

            <p className="mt-6 text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
              Dedicated healthcare professional with hands-on experience in ECG,
              ECHO and TMT diagnostic procedures. Focused on patient safety,
              accurate signal acquisition, cardiac monitoring and maintaining
              ethical clinical standards.
            </p>

            <div className="mt-8 flex gap-5">
              <a
                href="/resume.pdf"
                download
                className="px-7 py-3 bg-primary text-white rounded-lg text-sm font-medium hover:scale-105 transition shadow-md"
              >
                Download Resume
              </a>

              <a
                href="#contact"
                className="px-7 py-3 border border-primary text-primary rounded-lg text-sm font-medium hover:bg-primary hover:text-white transition"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-blue-100 dark:bg-gray-800 rounded-2xl blur-2xl opacity-40"></div>
              <img
                src="/profile.jpg"
                alt="Profile"
                className="relative w-80 rounded-2xl object-cover shadow-xl border border-gray-200 dark:border-gray-800"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-6">

          <h2 className="text-3xl font-semibold mb-8 text-primary">
            Professional Summary
          </h2>

          <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
            Completed one year of clinical internship at Apollo Hospital,
            Secunderabad, assisting cardiologists in performing diagnostic
            evaluations and patient monitoring. Experienced in accurate
            electrode placement, machine calibration, stress testing supervision
            and maintaining comprehensive patient records.
          </p>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-24 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950">
        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-3xl font-semibold mb-12 text-primary">
            Clinical Experience
          </h2>

          <div className="bg-blue-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-8 rounded-xl shadow-sm">

            <h3 className="font-semibold text-xl">
              Apollo Hospital, Secunderabad
            </h3>

            <p className="text-sm text-gray-500 mt-1 mb-6">
              Cardiology Department | 1 Year Internship
            </p>

            <ul className="space-y-3 text-gray-600 dark:text-gray-400 leading-relaxed">
              <li>• Assisted in ECG, ECHO and TMT diagnostic procedures</li>
              <li>• Ensured precise electrode positioning and signal clarity</li>
              <li>• Monitored patients during treadmill stress testing</li>
              <li>• Observed and reported abnormal findings</li>
              <li>• Maintained accurate and confidential medical documentation</li>
            </ul>

          </div>
        </div>
      </section>

      {/* COMPETENCIES */}
      <section id="competencies" className="py-24 border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-semibold mb-12 text-primary">
            Core Competencies
          </h2>

          <div className="grid md:grid-cols-2 gap-16 text-base">

            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Cardiac Diagnostics</h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>• Electrocardiogram (ECG)</li>
                <li>• Echocardiography (ECHO)</li>
                <li>• Treadmill Stress Test (TMT)</li>
                <li>• Lead Placement & Signal Acquisition</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Clinical Support</h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>• Patient Preparation & Positioning</li>
                <li>• Continuous Vital Monitoring</li>
                <li>• Medical Documentation</li>
                <li>• Equipment Safety & Hygiene Compliance</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 border-t border-gray-100 dark:border-gray-800 bg-blue-50 dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-6">

          <h2 className="text-3xl font-semibold mb-10 text-primary">
            Contact Information
          </h2>

          <div className="grid gap-6 text-lg text-gray-600 dark:text-gray-400">

            <div className="flex items-center gap-3">
              <Mail size={18}/>
              soumyaenkani@gmail.com
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18}/>
              8185813413
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={18}/>
              Telangana, India
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center text-sm text-gray-500 dark:text-gray-600 border-t border-gray-100 dark:border-gray-800">
        © 2026 Enkani Sowmya | Cardiology Technician Portfolio
      </footer>

    </div>
  );
}