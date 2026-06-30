/** @format */

import { motion } from "framer-motion";
import Particles from "react-tsparticles";
import { useEffect } from "react";

function CursorGlow() {
  useEffect(() => {
    const glow = document.createElement("div");
    glow.style.position = "fixed";
    glow.style.width = "200px";
    glow.style.height = "200px";
    glow.style.borderRadius = "50%";
    glow.style.pointerEvents = "none";
    glow.style.background =
      "radial-gradient(circle, rgba(139,92,246,0.35) 0%, transparent 70%)";
    glow.style.zIndex = "9999";
    document.body.appendChild(glow);

    const move = (e) => {
      glow.style.left = e.clientX - 100 + "px";
      glow.style.top = e.clientY - 100 + "px";
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return null;
}

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex items-center bg-black ">
      {/* Cursor Glow */}
      <CursorGlow />

      {/* 🌌 Animated Gradient Background */}
      <div className="absolute inset-0 bg-linear-to-r from-purple-600 via-blue-500 to-indigo-600 bg[length:200%_200%] animate-[gradientMove_10s_ease_infinite]" />

      {/* 🌌 Particles */}
      <Particles
        className="absolute inset-0"
        options={{
          particles: {
            number: { value: 40 },
            size: { value: 2 },
            move: { speed: 0.6 },
            opacity: { value: 0.2 },
          },
        }}
      />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center py-20">
        {/* LEFT */}
        <div>
<<<<<<< HEAD
=======
          

>>>>>>> 3bbe0e069bc4c24ec5aa164fc094083c31c3ca1c
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 py-10">
            Build Better Relationships <br />
            With{" "}
            <span className="bg-linear-to-r from-purple-300 to-blue-300 text-transparent bg-clip-text">
              Smart CRM
            </span>
          </h1>

          <p className="text-gray-200 mb-8 text-lg">
            Manage leads, track customers, and grow your business with a
            powerful and modern CRM solution.
          </p>

<<<<<<< HEAD
          <div className="flex gap-4 px-">
            <a href="/login">
              {" "}
              <button className="px-6 py-3 rounded-xl bg-white text-black font-semibold hover:scale-105 transition">
                Get Started
              </button>
            </a>
=======
          <div className="flex gap-4">
           <a href="/login"> <button className="px-6 py-3 rounded-xl bg-white text-black font-semibold hover:scale-105 transition">
              Get Started
            </button></a>

            <button className="px-6 py-3 rounded-xl border border-white/30 backdrop-blur-md hover:bg-white/10 transition">
              Live Demo
            </button>
>>>>>>> 3bbe0e069bc4c24ec5aa164fc094083c31c3ca1c
          </div>
        </div>

        {/* RIGHT (Animated Dashboard) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl"
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            CRM Insights Hub
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white/20 p-4 rounded-lg text-center"
            >
              <div className="text-3xl mb-2">👥</div>
              <div className="text-white font-semibold">Total Customers</div>
              <div className="text-2xl text-purple-300">1,234</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="bg-white/20 p-4 rounded-lg text-center"
            >
              <div className="text-3xl mb-2">🎯</div>
              <div className="text-white font-semibold">Active Leads</div>
              <div className="text-2xl text-blue-300">567</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="bg-white/20 p-4 rounded-lg text-center"
            >
              <div className="text-3xl mb-2">📊</div>
              <div className="text-white font-semibold">Projects</div>
              <div className="text-2xl text-green-300">89</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.0 }}
              className="bg-white/20 p-4 rounded-lg text-center"
            >
              <div className="text-3xl mb-2">👤</div>
              <div className="text-white font-semibold">Users</div>
              <div className="text-2xl text-pink-300">42</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
