import { Github, Linkedin, Mail } from "lucide-react";

export default function SocialNav() {
  return (
    <div className="flex items-center gap-6 justify-center mt-8">
      {/* GitHub */}
      <a
        href="https://github.com/moutazmahmoud"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-600 dark:text-gray-300 hover:text-purple-600 transition"
      >
        <Github size={22} />
      </a>

      {/* LinkedIn */}
      <a
        href="https://www.linkedin.com/in/moutaz-mahmoud-7079101ba/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-600 dark:text-gray-300 hover:text-purple-600 transition"
      >
        <Linkedin size={22} />
      </a>

      {/* Email */}
      <a
        href="mailto:moutaz.prof.egy@gmail.com"
        className="text-gray-600 dark:text-gray-300 hover:text-purple-600 transition"
      >
        <Mail size={22} />
      </a>
    </div>
  );
}
