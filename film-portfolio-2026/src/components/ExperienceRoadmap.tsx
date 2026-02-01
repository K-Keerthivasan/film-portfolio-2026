"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const storyNodes = [
  {
    title: "Video Editor & Social Media Manager",
    subtitle: "K2 Digital Media",
    date: "2023 - Present",
    points: [
      "Filmed and edited short-form promo content for Reels and ad campaigns.",
      "Managed Instagram workflows: planning, posting, and captions.",
      "Created ad creatives for Reels, Stories, and posts for paid formats.",
    ],
  },
  {
    title: "Freelancer Editor",
    subtitle: "Independent",
    date: "2021 - Present",
    points: [
      "Short-form and long-form edits for social platforms and YouTube.",
      "Client-ready delivery with revisions and versioning.",
      "Retention-focused pacing with clean story flow.",
    ],
  },
  {
    title: "Content Creator",
    subtitle: "YouTube - Clubjunk",
    date: "2020 - 2022",
    points: [
      "Developed video concepts and managed end-to-end production.",
      "Edited content for retention with strong pacing and storytelling.",
      "Used YouTube Studio analytics to optimize CTR and watch time.",
    ],
  },
  {
    title: "Visual Effects and Editing for Contemporary Media",
    subtitle: "Fanshawe College, London, ON, Canada",
    date: "2024 - 2025",
    points: [
      "VFX compositing, tracking, and cleanup pipelines.",
      "Short-form editing workflows for contemporary media.",
    ],
  },
  {
    title: "Game Development – Advance Programming",
    subtitle: "Fanshawe College, Downtown London, ON, Canada",
    date: "2023 - 2024",
    points: [
      "Advanced programming foundations for interactive media.",
      "Real-time logic and systems thinking for production.",
    ],
  },
  {
    title: "Master of Computer Applications (MCA)",
    subtitle:
      "College of Engineering Guindy, Anna University, Chennai, India",
    date: "2020 - 2022",
    points: [
      "Applied software engineering and systems thinking.",
      "Built technical foundation for post-production tooling.",
    ],
  },
  {
    title: "Bachelor of Commerce (B. Com)",
    subtitle:
      "Ramakrishna Mission Vivekananda College, Chennai, India",
    date: "2017 - 2020",
    points: [
      "Business fundamentals and communication skills.",
      "Structured workflows for creative project delivery.",
    ],
  },
];

export default function ExperienceRoadmap() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="story-roadmap">
      <motion.h2
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        className="story-title"
      >
        My Story
      </motion.h2>

      <div className="story-track">
        <motion.div
          initial={{ height: 0 }}
          whileInView={{ height: "100%" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="story-line"
        />

        {storyNodes.map((node, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={`${node.title}-${node.date}`}
              className={`story-node ${index % 2 === 0 ? "left" : "right"}`}
            >
              <motion.button
                type="button"
                className={`story-dot ${isActive ? "active" : ""}`}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                aria-label={`${node.title} ${node.date}`}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.2 + index * 0.15 }}
              />

              <motion.div
                className={`story-card ${isActive ? "active" : ""}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <button
                  type="button"
                  className="story-card-title"
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  <span>{node.title}</span>
                  <span className="story-date">{node.date}</span>
                </button>
                <p className="story-subtitle">{node.subtitle}</p>
                <div className={`story-details ${isActive ? "show" : ""}`}>
                  <ul>
                    {node.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
