"use client";

import { motion } from "framer-motion";

export default function AboutBento() {
  return (
    <div className="bento-grid">
      <motion.div
        whileHover={{ y: -6 }}
        className="bento-card bento-wide bento-production"
      >
        <div>
          <span className="bento-pill">Production</span>
          <h2 className="bento-title">
            Keerthi<span>.</span>
          </h2>
          <p className="bento-body">
            Experienced in social campaign planning and high-velocity delivery
            workflows.
          </p>
        </div>
        <div className="bento-tags">
          <span>// CAMPAIGN PLANNING</span>
          <span>// WORKFLOW OPS</span>
        </div>
      </motion.div>

      <div className="bento-card bento-gear">
        <span className="bento-pill">Gear</span>
        <div className="bento-gear-stack">
          <h3>Sony FX3</h3>
          <h3>Alpha 7</h3>
          <h3>DJI Gimbal</h3>
        </div>
        <div className="marquee">
          <div className="marquee-track">
            <span>Sony FX3</span>
            <span>DJI Gimbal</span>
            <span>iPhone 17 Pro</span>
            <span>DJI Mic Mini</span>
            <span>Tripod</span>
            <span>SSDs</span>
            <span>Sony FX3</span>
            <span>DJI Gimbal</span>
            <span>iPhone 17 Pro</span>
            <span>DJI Mic Mini</span>
            <span>Tripod</span>
            <span>SSDs</span>
          </div>
        </div>
      </div>

    </div>
  );
}
