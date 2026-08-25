import { useState } from "react";
import { ChevronDown, ExternalLink, Github } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollFloat from "../components/ScrollFloat";
import ShinyText from "../components/ShinyText";
import { projects } from "../data/rachandeepProjects";
import { profileData } from "../data/rachandeepProfile";

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [openIndex, setOpenIndex] = useState(0);

  const visibleProjects = showAll ? projects : projects.slice(0, 4);

  const toggle = (index) => setOpenIndex((prev) => (prev === index ? null : index));

  return (
    <motion.section
      id="projects"
      className="scroll-mt-24 bg-white dark:bg-black text-black dark:text-white
                 px-6 md:px-12 py-20 max-w-6xl mx-auto transition-colors duration-500"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Header */}
      <div className="flex items-end justify-between border-b border-gray-200 dark:border-neutral-800 pb-4 mb-0 gap-4">
        <div className="flex flex-col space-y-2">
          <ShinyText
            text="GitHub"
            disabled={false}
            speed={3}
            className="text-sm font-semibold uppercase tracking-[0.3em]"
          />
          <ScrollFloat
            containerClassName="text-left"
            textClassName="text-4xl font-bold uppercase text-gray-900 dark:text-white transition-colors duration-500"
          >
            Projects
          </ScrollFloat>
        </div>
        <span className="text-xs font-medium tracking-[0.12em] text-gray-400 dark:text-gray-500 pb-1">
          {String(projects.length).padStart(2, "0")} WORKS
        </span>
      </div>

      {/* Rows */}
      <div className="flex flex-col">
        {visibleProjects.map((project, index) => {
          const isOpen = openIndex === index;
          return (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="border-b border-gray-100 dark:border-neutral-900"
            >
              {/* Row header */}
              <button
                onClick={() => toggle(index)}
                className="w-full grid grid-cols-[2.5rem_1fr_auto] items-center gap-5
                           px-2 py-5 text-left
                           transition-colors duration-200
                           hover:bg-gray-50 dark:hover:bg-neutral-950 rounded-md"
              >
                <span className="text-sm font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400 text-right">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0">
                  <p className="text-lg font-semibold text-gray-900 dark:text-white leading-snug">
                    {project.name}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mt-0.5">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  <span className="text-xs font-medium bg-teal-50 dark:bg-cyan-400/10
                                   text-teal-700 dark:text-cyan-400
                                   px-2 py-0.5 rounded-full
                                   border border-teal-200 dark:border-cyan-400/30">
                    {project.category}
                  </span>
                  <div className="hidden sm:flex flex-wrap gap-1.5 justify-end max-w-[220px]">
                    {project.tech.slice(0, 3).map((t, i) => (
                      <span
                        key={i}
                        className="text-xs font-medium bg-gray-100 dark:bg-neutral-900
                                   text-gray-700 dark:text-gray-300
                                   px-2 py-0.5 rounded-full
                                   border border-gray-200 dark:border-neutral-800
                                   transition-colors duration-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </button>

              {/* Expanded detail panel */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-2 pb-8 pt-1 flex flex-col gap-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t, i) => (
                          <span
                            key={i}
                            className="text-xs font-medium bg-gray-100 dark:bg-neutral-900
                                       text-gray-700 dark:text-gray-300
                                       px-2 py-0.5 rounded-full
                                       border border-gray-200 dark:border-neutral-800"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {project.outcome && (
                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                          {project.outcome}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-4">
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 text-sm font-medium
                                       text-teal-600 dark:text-cyan-400 hover:underline"
                          >
                            <ExternalLink className="w-4 h-4" /> Visit site
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 text-sm font-medium
                                       text-teal-600 dark:text-cyan-400 hover:underline"
                          >
                            <Github className="w-4 h-4" /> View on GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Load more / GitHub */}
      <div className="pt-4 flex justify-center">
        {!showAll ? (
          <button
            onClick={() => setShowAll(true)}
            className="text-sm font-medium text-teal-600 dark:text-cyan-400 hover:underline flex items-center gap-2 transition-colors duration-200"
          >
            Show more projects <ChevronDown className="w-4 h-4" />
          </button>
        ) : (
          <a
            href={`${profileData.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-teal-600 dark:text-cyan-400 hover:underline flex items-center gap-2 transition-colors duration-200"
          >
            More on GitHub
          </a>
        )}
      </div>
    </motion.section>
  );
}
