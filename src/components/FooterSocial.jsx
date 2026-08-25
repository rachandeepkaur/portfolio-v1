import { Github, Linkedin, Mail } from "lucide-react";
import { profileData } from "../data/rachandeepProfile";

export default function FooterSocial() {
  return (
    <footer
      className="footer-social bg-white dark:bg-black text-black dark:text-white
                 border-t border-gray-200 dark:border-card-dark fixed bottom-0 left-0 w-full z-50
                 transition-colors duration-500"
    >
      <div className="footer-content flex flex-col sm:flex-row justify-center items-center gap-5 py-4">
        <div className="icons flex items-center gap-5">
          {/* LinkedIn */}
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-black dark:text-white hover:text-teal-600 dark:hover:text-cyan-400
                       transition-transform duration-300 hover:scale-110"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>

          {/* GitHub */}
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-black dark:text-white hover:text-teal-600 dark:hover:text-cyan-400
                       transition-transform duration-300 hover:scale-110"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />

          </a>

          {/* Email */}
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profileData.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-black dark:text-white hover:text-teal-600 dark:hover:text-cyan-400
                       transition-transform duration-300 hover:scale-110"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
