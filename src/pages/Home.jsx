import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Lanyard from "../components/Lanyard";
import { Cloud } from "lucide-react";
import {
  SiPython,
  SiTypescript,
  SiJavascript,
  SiOpenjdk,
  SiPostgresql,
  SiSharp,
  SiGnubash,
  SiCplusplus,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiNestjs,
  SiFastapi,
  SiGraphql,
  SiRedis,
  SiSupabase,
  SiMongodb,
  SiSnowflake,
  SiDbt,
  SiApacheairflow,
  SiPytorch,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiGooglecloud,
  SiAmazonwebservices,
  SiDocker,
  SiKubernetes,
  SiGithubactions,
  SiTailwindcss,
  SiOpenai,
  SiHuggingface,
  SiTableau,
} from "react-icons/si";
import { profileData, techStack } from "../data/rachandeepProfile";

const ICONS = {
  SiPython,
  SiTypescript,
  SiJavascript,
  SiOpenjdk,
  SiPostgresql,
  SiSharp,
  SiGnubash,
  SiCplusplus,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiNestjs,
  SiFastapi,
  SiGraphql,
  SiRedis,
  SiSupabase,
  SiMongodb,
  SiSnowflake,
  SiDbt,
  SiApacheairflow,
  SiPytorch,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiGooglecloud,
  SiAmazonwebservices,
  SiDocker,
  SiKubernetes,
  SiGithubactions,
  SiTailwindcss,
  SiOpenai,
  SiHuggingface,
  SiTableau,
  Cloud,
};

export default function Home() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const checkTheme = () => {
      const isDark = document.documentElement.classList.contains("dark");
      setTheme(isDark ? "dark" : "light");
    };
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.4, duration: 0.6, ease: "easeOut" },
    }),
  };

  const resolvedTechStack = techStack.map((item) => ({
    Icon: ICONS[item.icon],
    name: item.name,
  }));

  return (
    <section
      id="home"
      className="relative scroll-mt-20 flex flex-col justify-center items-start
                 h-auto lg:h-[calc(100vh-5rem)] px-5 sm:px-8 md:px-12 py-24 lg:py-0
                 max-w-6xl mx-auto bg-white dark:bg-black
                 transition-colors duration-500"
      style={{ overflow: "visible" }}
    >
      <div
        className="relative z-10 w-full flex flex-col lg:flex-row lg:items-center lg:gap-8 lg:-mt-20"
        style={{ overflow: "visible" }}
      >
        {/* Left column - Text content */}
        <div className="space-y-5 sm:space-y-6 text-left w-full lg:w-3/5 transition-colors duration-500">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="text-base sm:text-lg font-medium text-teal-600 dark:text-cyan-400 transition-colors duration-500"
          >
            {profileData.heroKicker}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.5}
            className="text-5xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight transition-colors duration-500"
          >
            {profileData.name}.
          </motion.h1>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-200 transition-colors duration-500"
          >
            {profileData.title}
          </motion.h2>

          {profileData.heroIntro.map((paragraph, index) => (
            <motion.p
              key={index}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1.5 + index * 0.5}
              className="text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl text-sm sm:text-base transition-colors duration-500"
            >
              {paragraph}
            </motion.p>
          ))}

          {/* Tech stack ticker */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-10 overflow-x-clip overflow-y-visible border-t border-gray-200 dark:border-gray-700 pt-4 pb-8 transition-colors duration-500"
          >
            <div className="relative flex overflow-x-clip overflow-y-visible whitespace-nowrap">
              <div
                className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
                style={{ background: "linear-gradient(to right, var(--fade-bg), transparent)" }}
              />
              <div
                className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
                style={{ background: "linear-gradient(to left, var(--fade-bg), transparent)" }}
              />
              <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, duration: 65, ease: "linear" }}
                className="flex gap-8 text-teal-600 dark:text-cyan-400 font-medium text-sm sm:text-base md:text-lg transition-colors duration-500"
              >
                {[...resolvedTechStack, ...resolvedTechStack, ...resolvedTechStack].map((item, index) => (
                  <div key={index} className="group relative flex-shrink-0">
                    <item.Icon
                      className="w-6 h-6 sm:w-7 sm:h-7 transition-colors duration-200
                                 group-hover:text-black dark:group-hover:text-white"
                    />
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2
                                     opacity-0 group-hover:opacity-100 transition-opacity
                                     text-xs text-gray-600 dark:text-gray-300 whitespace-nowrap pointer-events-none">
                      {item.name}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Right column — Lanyard */}
        <motion.div
          className="hidden lg:block"
          style={{
            position: "absolute",
            top: "-6rem",
            right: "-3rem",
            width: "40%",
            height: "600px",
            overflow: "visible",
            pointerEvents: "none",
            zIndex: 20,
          }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
        >
          <Lanyard
            position={[0, 0, 25]}
            gravity={[0, -40, 0]}
            cardImage={profileData.cardImage}
            name={profileData.name}
            role={profileData.cardRole}
            theme={theme}
          />
        </motion.div>
      </div>
    </section>
  );
}
