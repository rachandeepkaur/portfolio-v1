import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollFloat from "../components/ScrollFloat";
import ShinyText from "../components/ShinyText";
import { experiences } from "../data/rachandeepExperience";

export default function Experience() {
  const [openIndex, setOpenIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const toggleIndex = (index) =>
    setOpenIndex((prev) => (prev === index ? null : index));

  const visibleExperiences = showAll ? experiences : experiences.slice(0, 3);

  return (
    <motion.section
      id="experience"
      className="scroll-mt-24 bg-white dark:bg-black text-black dark:text-white
                 px-6 md:px-12 py-20 max-w-6xl mx-auto transition-colors duration-500"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr),minmax(0,1.25fr)]">

        {/* Left label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-5 text-left"
        >
          <ShinyText
            text="Work History"
            disabled={false}
            speed={3}
            className="text-sm font-semibold uppercase tracking-[0.4em]"
          />
          <ScrollFloat
            containerClassName="text-left"
            textClassName="text-4xl font-bold uppercase text-gray-900 dark:text-white"
          >
            Experience
          </ScrollFloat>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            From writing my first production code to architecting distributed systems for enterprise
            clients, and now building AI-native products of my own.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="flex flex-col">
          {visibleExperiences.map((role, index) => {
            const isOpen = openIndex === index;
            const isLast = index === visibleExperiences.length - 1;

            return (
              <motion.div
                key={role.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true, amount: 0.2 }}
                className="grid grid-cols-[44px_1fr] gap-x-4"
              >
                {/* Logo + spine */}
                <div className="flex flex-col items-center">
                  <div className="flex flex-col items-center flex-shrink-0 mt-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center
                                  text-white text-sm font-semibold ${role.logoTone}`}
                    >
                      {role.logoInitial}
                    </div>
                  </div>
                  {!isLast && (
                    <div className="w-0.5 flex-1 mt-1.5 bg-gray-200 dark:bg-neutral-800" />
                  )}
                </div>

                {/* Content */}
                <div className="pb-2">
                  <button
                    onClick={() => toggleIndex(index)}
                    className="w-full flex items-start justify-between gap-4
                               text-left pt-3 pb-4 group"
                    aria-expanded={isOpen}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-lg font-semibold text-gray-900 dark:text-white leading-snug">
                        {role.title}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                        {role.link ? (
                          <a
                            href={role.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-gray-700 dark:text-gray-300 font-medium
                                       border-b border-transparent
                                       hover:border-gray-700 dark:hover:border-gray-300
                                       transition-colors duration-200"
                          >
                            {role.company}
                          </a>
                        ) : (
                          <span className="text-gray-700 dark:text-gray-300 font-medium">
                            {role.company}
                          </span>
                        )}
                        <span className="px-2 text-gray-300 dark:text-gray-700">·</span>
                        {role.location}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 flex-shrink-0 pt-0.5">
                      <span className="text-sm font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        {role.duration}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 space-y-2">
                          {role.bullets.map((bullet, idx) => (
                            <p
                              key={idx}
                              className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed"
                            >
                              {bullet}
                            </p>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}

          {/* Show more / less */}
          {experiences.length > 3 && (
            <div className="pt-2 flex justify-center">
              <button
                onClick={() => setShowAll((prev) => !prev)}
                className="text-sm font-medium text-teal-600 dark:text-cyan-400
                           hover:underline flex items-center gap-2
                           transition-colors duration-200"
              >
                {showAll
                  ? (<>Show less roles <ChevronUp className="w-4 h-4" /></>)
                  : (<>Show more roles <ChevronDown className="w-4 h-4" /></>)
                }
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
