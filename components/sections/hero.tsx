"use client"

import React from "react"
import { ArrowDown, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export function HeroSection() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const target = document.querySelector(id)
    if (target) {
      const offset = 80
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = target.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  }

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Ken Burns effect */}
      <motion.div
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center 65%",
        }}
      />

      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/40 to-slate-950/60 z-10" />

      {/* Hero content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 text-center text-white flex flex-col items-center">
        
        {/* Animated small label */}
        <motion.span
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-sky-300 mb-4"
        >
          Nhà Của Ba Homestay | Biển Trung Lương
        </motion.span>

        {/* Large Heading */}
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-heading text-4xl sm:text-6xl md:text-7xl font-bold leading-tight tracking-tight mb-6"
        >
          Thức dậy cùng <br className="sm:hidden" />
          <span className="text-gradient bg-gradient-to-r from-sky-400 via-sky-300 to-amber-200">
            tiếng sóng biển
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-sm sm:text-lg md:text-xl font-light font-sans text-slate-200 max-w-2xl mb-10 leading-relaxed"
        >
          Nghỉ dưỡng giữa thiên nhiên xanh mát tại Nhà Của Ba Homestay - Nơi chốn chữa lành tâm hồn, lắng nghe nhịp điệu bình yên từ đại dương xanh thẳm.
        </motion.p>

        {/* Buttons CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#lien-he"
            onClick={(e) => scrollToSection(e, "#lien-he")}
            className="flex items-center justify-center w-full sm:w-auto px-8 py-4 rounded-full text-sm font-bold bg-sky-500 hover:bg-sky-600 shadow-lg shadow-sky-500/20 active:scale-95 transition-all text-white group"
          >
            <span>Đặt phòng ngay</span>
            <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a
            href="#phong"
            onClick={(e) => scrollToSection(e, "#phong")}
            className="flex items-center justify-center w-full sm:w-auto px-8 py-4 rounded-full text-sm font-bold bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 active:scale-95 transition-all text-white"
          >
            Xem phòng của Ba
          </a>
        </motion.div>
      </div>

      {/* Floating indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:block"
      >
        <a
          href="#gioi-thieu"
          onClick={(e) => scrollToSection(e, "#gioi-thieu")}
          className="flex flex-col items-center text-xs font-semibold text-slate-300 hover:text-white transition-colors"
        >
          <span>Khám phá thêm</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="mt-2"
          >
            <ArrowDown className="h-4 w-4 text-sky-400" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  )
}
