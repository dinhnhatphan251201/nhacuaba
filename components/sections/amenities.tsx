"use client"

import React from "react"
import { Compass, Flame, Wifi, Wind, Camera, Sun, Sunset, Car } from "lucide-react"
import { motion, Variants } from "framer-motion"

const AMENITIES = [
  {
    icon: Compass,
    title: "View Biển Trực Diện",
    desc: "100% tầm nhìn mở hướng thẳng ra bãi biển Trung Lương trong xanh, mát lành.",
  },
  {
    icon: Flame,
    title: "Bếp Nướng BBQ",
    desc: "Cung cấp đầy đủ bếp nướng ngoài trời để tổ chức những bữa tiệc hải sản ấm cúng.",
  },
  {
    icon: Wifi,
    title: "Wifi Tốc Độ Cao",
    desc: "Đường truyền Internet ổn định, phủ sóng toàn bộ khuôn viên, thích hợp làm việc từ xa.",
  },
  {
    icon: Wind,
    title: "Điều Hòa Mát Lạnh",
    desc: "Trang bị máy lạnh đời mới, đem lại giấc ngủ sâu và mát mẻ sau ngày dài tắm biển.",
  },
  {
    icon: Camera,
    title: "Góc Check-in Sống Ảo",
    desc: "Nhiều góc trang trí mộc mạc, hòa mình cùng cây xanh và nắng gió biển để lưu giữ kỷ niệm.",
  },
  {
    icon: Sun,
    title: "Bình Minh Rực Rỡ",
    desc: "Mở cửa phòng là đón trọn ánh nắng ban mai đầu tiên soi rọi lên mặt biển lấp lánh.",
  },
  {
    icon: Sunset,
    title: "Hoàng Hôn Lãng Mạn",
    desc: "Thưởng thức khoảnh khắc ráng chiều buông xuống biển yên bình đầy lãng mạn.",
  },
  {
    icon: Car,
    title: "Bãi Đậu Xe Rộng Rãi",
    desc: "Khu vực để xe an toàn, rộng rãi cho cả xe máy và ô tô ngay sát homestay.",
  },
]

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
}

export function AmenitiesSection() {
  return (
    <section id="tien-ich" className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-900/50 relative overflow-hidden">
      {/* Decorative gradient lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e908_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e908_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-sky-500">
            Tiện nghi tại Nhà Của Ba
          </span>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
            Mọi thứ bạn cần cho một kỳ nghỉ trọn vẹn
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-sans font-light max-w-2xl mx-auto">
            Chúng mình chăm chút từng góc nhỏ để mang lại sự tiện nghi tối đa nhưng vẫn giữ trọn nét hoang sơ, tự nhiên nhất của một homestay miền biển.
          </p>
        </div>

        {/* Grid List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {AMENITIES.map((amenity, idx) => {
            const IconComponent = amenity.icon
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="group relative bg-white dark:bg-slate-950 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800/80 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
              >
                {/* Glow behind icon */}
                <div className="absolute -top-10 -left-10 w-24 h-24 bg-sky-100 dark:bg-sky-950/30 rounded-full group-hover:scale-150 transition-transform duration-500 pointer-events-none z-0" />

                <div className="relative z-10 space-y-5">
                  {/* Icon box */}
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-sky-50 dark:bg-sky-900/20 text-sky-500 dark:text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-colors duration-300">
                    <IconComponent className="h-6 w-6" />
                  </div>

                  {/* Title & Desc */}
                  <h3 className="font-heading font-semibold text-lg text-slate-800 dark:text-white">
                    {amenity.title}
                  </h3>
                  
                  <p className="text-sm font-sans text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                    {amenity.desc}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
