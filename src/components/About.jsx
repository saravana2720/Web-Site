import React from "react";
import { motion } from "framer-motion";

/* Animation Variants */
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-b from-gray-900 to-gray-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* WHO WE ARE */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto mb-20 text-center"
        >
          <h3 className="text-xl md:text-2xl font-bold mb-5">
            <span className="bg-gradient-to-r from-[#0A1AFF] via-[#7C6CFF] to-[#FF2FD5] bg-clip-text text-transparent">
              Who We Are
            </span>
          </h3>

          <div className="space-y-4 text-sm md:text-base text-gray-300 leading-relaxed">
            <p>
              At{" "}
              <span className="font-semibold text-white">
                TriMindsTech
              </span>
              , we combine intelligence and innovation to deliver reliable,
              scalable digital solutions. Our team focuses on building modern web
              and application platforms powered by artificial intelligence,
              data-driven systems, and cloud-native architecture.
            </p>

            <p>
              We partner with businesses to design and engineer custom technology
              solutions that are{" "}
              <span className="text-indigo-300 font-medium">
                secure
              </span>
              ,{" "}
              <span className="text-purple-300 font-medium">
                efficient
              </span>
              , and{" "}
              <span className="text-pink-300 font-medium">
                built for long-term growth
              </span>
              . Every solution is developed with a strong emphasis on
              performance, scalability, and real-world impact.
            </p>
          </div>
        </motion.div>

        {/* MISSION & VISION */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-gray-800/30 to-gray-900/30 rounded-2xl p-8 md:p-10 border border-white/10 max-w-5xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-10 text-gray-300 text-sm md:text-base leading-relaxed">
            <div>
              <h4 className="text-base font-semibold text-white mb-2">
                Our Mission
              </h4>
              <p>
                To engineer intelligent, cost-effective digital solutions—
                spanning web and application development, AI automation, data
                engineering, and cloud infrastructure—that simplify operations,
                enhance decision-making, and accelerate business outcomes.
              </p>
            </div>

            <div>
              <h4 className="text-base font-semibold text-white mb-2">
                Our Vision
              </h4>
              <p>
                To become a trusted technology partner delivering intelligent,
                future-ready digital solutions that empower businesses to
                innovate, adapt, and scale with confidence in an evolving
                digital landscape.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-20 text-center"
        >
          <p className="text-base md:text-lg text-gray-300 mb-6 max-w-2xl mx-auto">
            Let’s build intelligent solutions that create long-term business
            value.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-sm md:text-base shadow-lg hover:shadow-indigo-500/30 hover:scale-[1.03] transition-all"
          >
            Start Your Project →
          </a>
        </motion.div>

      </div>
    </section>
  );
}