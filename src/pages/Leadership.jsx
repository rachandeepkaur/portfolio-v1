import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";
import ScrollFloat from "../components/ScrollFloat";
import ShinyText from "../components/ShinyText";
import { education, profileData } from "../data/rachandeepProfile";
import { achievements, leadershipRoles } from "../data/rachandeepAchievements";

export default function Leadership() {
  const [accoladeIndex, setAccoladeIndex] = useState(0);

  return (
    <motion.section
      id="achievements"
      className="scroll-mt-24 bg-white dark:bg-black text-black dark:text-white
                 px-6 md:px-12 py-20 max-w-6xl mx-auto transition-colors duration-500"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <ScrollFloat
        containerClassName="mb-12 text-center"
        textClassName="text-4xl font-bold uppercase text-gray-900 dark:text-white transition-colors duration-500"
      >
        Achievements
      </ScrollFloat>

      {/* Education Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-20"
      >
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr),minmax(0,2fr)] items-start">

          {/* Left label */}
          <div className="text-center md:text-left space-y-4">
            <ShinyText
              text="Background"
              disabled={false}
              speed={3}
              className="text-sm font-semibold uppercase tracking-[0.3em]"
            />
            <h3 className="text-4xl font-bold uppercase text-gray-900 dark:text-white">
              Education
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg">
              From a B.Tech in Computer Science to an M.S. in Applied Data Science.
            </p>
          </div>

          {/* Right — timeline */}
          <div className="flex flex-col">
            {education.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group grid grid-cols-[44px_1fr] gap-x-4"
              >
                {/* Spine */}
                <div className="flex flex-col items-center">
                  <div
                    className="w-2 h-2 rounded-full border border-gray-300 dark:border-gray-600
                                bg-white dark:bg-black flex-shrink-0 mt-2
                                group-hover:bg-gray-900 dark:group-hover:bg-white
                                group-hover:border-gray-900 dark:group-hover:border-white
                                transition-all duration-200"
                  />
                  {index < education.length - 1 && (
                    <div className="w-0.5 flex-1 mt-1.5 bg-gray-200 dark:bg-neutral-800" />
                  )}
                </div>

                {/* Content */}
                <div className="pb-8">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                    <p className="text-lg font-semibold text-gray-900 dark:text-white leading-snug">
                      {item.degree}
                    </p>
                    <span className="text-sm font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400 flex-shrink-0">
                      {item.duration}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {item.institution}
                    {item.coursework.length > 0 && (
                      <span className="block mt-1 text-gray-500 dark:text-gray-400">
                        Coursework: {item.coursework.join(", ")}
                      </span>
                    )}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Leadership / Campus Involvement Section */}
      {leadershipRoles.map((role, roleIndex) => (
        <motion.div
          key={roleIndex}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <div className="grid gap-10 md:grid-cols-[minmax(0,1fr),minmax(0,2fr)] items-start">

            {/* Left label */}
            <div className="text-center md:text-left space-y-4">
              <ShinyText
                text="Involvement"
                disabled={false}
                speed={3}
                className="text-sm font-semibold uppercase tracking-[0.3em]"
              />
              <h3 className="text-4xl font-bold uppercase text-gray-900 dark:text-white">
                Leadership
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg">
                Campus roles at {role.org} supporting students, faculty, and library innovation.
              </p>
            </div>

            {/* Right — timeline */}
            <div className="flex flex-col">
              {role.positions.map((pos, posIndex) => (
                <motion.div
                  key={posIndex}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: posIndex * 0.08 }}
                  className="group grid grid-cols-[44px_1fr] gap-x-4"
                >
                  {/* Spine */}
                  <div className="flex flex-col items-center">
                    <div
                      className="w-2 h-2 rounded-full border border-gray-300 dark:border-gray-600
                                  bg-white dark:bg-black flex-shrink-0 mt-2
                                  group-hover:bg-gray-900 dark:group-hover:bg-white
                                  group-hover:border-gray-900 dark:group-hover:border-white
                                  transition-all duration-200"
                    />
                    {posIndex < role.positions.length - 1 && (
                      <div className="w-0.5 flex-1 mt-1.5 bg-gray-200 dark:bg-neutral-800" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="pb-8">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                      <p className="text-lg font-semibold text-gray-900 dark:text-white leading-snug">
                        {pos.title}
                      </p>
                      <span className="text-sm font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400 flex-shrink-0">
                        {pos.date}
                      </span>
                    </div>
                    {pos.location && (
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                        {pos.location}
                      </p>
                    )}
                    <ul className="space-y-1">
                      {pos.bullets.map((bullet, i) => (
                        <li
                          key={i}
                          className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      ))}

      {/* Accolades Section */}
      <div className="mt-4">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr),minmax(0,2fr)] items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left space-y-4"
          >
            <ShinyText
              text="Awards"
              disabled={false}
              speed={3}
              className="text-sm font-semibold uppercase tracking-[0.3em]"
            />
            <h3 className="text-4xl font-bold uppercase text-gray-900 dark:text-white">Accolades</h3>
            <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg">
              Recognition, conferences, and community involvement in the AI and data engineering space.
            </p>
          </motion.div>

          <div className="flex flex-col gap-6">
            {/* Carousel card */}
            <div className="border-t border-gray-200 dark:border-card-dark pt-5 min-h-[160px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={accoladeIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">
                      {achievements[accoladeIndex].title}
                    </p>
                    <span className="text-sm font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400 flex-shrink-0">
                      {achievements[accoladeIndex].date}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {achievements[accoladeIndex].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between md:-mt-4">
              <button
                onClick={() => setAccoladeIndex((prev) => (prev - 1 + achievements.length) % achievements.length)}
                className="flex items-center gap-1.5 text-sm font-medium text-gray-500 dark:text-gray-400
                           hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>

              {/* Dots */}
              <div className="flex items-center gap-2">
                {achievements.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setAccoladeIndex(i)}
                    className={`rounded-full transition-all duration-300 ${
                      i === accoladeIndex
                        ? "w-5 h-1.5 bg-gray-900 dark:bg-white"
                        : "w-1.5 h-1.5 bg-gray-300 dark:bg-neutral-600 hover:bg-gray-400 dark:hover:bg-neutral-500"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => setAccoladeIndex((prev) => (prev + 1) % achievements.length)}
                className="flex items-center gap-1.5 text-sm font-medium text-gray-500 dark:text-gray-400
                           hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Made with love */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mt-16 text-center flex justify-center items-center gap-2 text-gray-500 dark:text-gray-400"
      >
        <span className="text-sm font-medium">Made with</span>
        <Heart className="w-4 h-4 text-[#d50202]" fill="#d50202" />
        <span className="text-sm font-medium">by {profileData.name}.</span>
      </motion.div>
    </motion.section>
  );
}
