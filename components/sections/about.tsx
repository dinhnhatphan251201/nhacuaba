"use client"

import React from "react"
import { motion } from "framer-motion"
import Image from "next/image"

export function AboutSection() {
  return (
    <section id="gioi-thieu" className="py-24 sm:py-32 overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-sky-500">
                Câu chuyện của chúng mình
              </span>
              <h2 className="font-heading text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                Nơi lắng đọng <br />
                những khoảnh khắc bình yên
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 font-sans text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base font-light"
            >
              <p>
                Tại <strong className="font-semibold text-slate-800 dark:text-white">Nhà Của Ba Homestay</strong>, chúng mình không chỉ cung cấp một căn phòng để ngủ. Chúng mình xây dựng một không gian để bạn thuộc về — một nơi trú ẩn nhẹ nhàng, ẩn mình bên bờ biển Trung Lương hoang sơ của đất Cát Tiến, Phù Cát.
              </p>
              <p>
                Được bao bọc bởi những hàng cây xanh mướt, tiếng gió vi vu qua kẽ lá, hòa cùng tiếng sóng biển vỗ rì rào ngày đêm. Mỗi buổi sáng tại Nhà Của Ba, bạn có thể tự do pha một tách trà nóng, bước chân trần trên cát mềm, ngắm nhìn ánh bình minh rạng rỡ dần hé lộ phía chân trời.
              </p>
              <p>
                Đó là trải nghiệm tự do kết nối lại với chính mình. Dành thời gian bên gia đình bên bếp than hồng nghi ngút khói tiệc BBQ buổi tối, hay đơn giản là tựa lưng nghe một bản nhạc nhẹ ngắm hoàng hôn buông xuống. Mọi bộn bề, lo toan thường nhật dường như đều được cuốn trôi đi theo làn sóng biển.
              </p>
            </motion.div>

            {/* Micro stats / key features */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200/60 dark:border-slate-800/60"
            >
              <div>
                <span className="block font-heading text-2xl sm:text-3xl font-bold text-sky-500">100%</span>
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold mt-1 block">
                  View biển Trung Lương
                </span>
              </div>
              <div>
                <span className="block font-heading text-2xl sm:text-3xl font-bold text-sky-500">Nhiều</span>
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold mt-1 block">
                  Cây xanh & Không gian
                </span>
              </div>
              <div>
                <span className="block font-heading text-2xl sm:text-3xl font-bold text-sky-500">Chữa</span>
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold mt-1 block">
                  Lành & Bình yên
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Image Display with organic shapes and shadows */}
          <div className="lg:col-span-6 relative flex justify-center">
            
            {/* Background decorative blob */}
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-sky-200/40 dark:bg-sky-900/10 rounded-full filter blur-2xl z-0" />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-amber-100/40 dark:bg-amber-950/10 rounded-full filter blur-3xl z-0" />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative z-10 w-full max-w-[450px]"
            >
              {/* Premium image container */}
              <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl relative border-4 border-white dark:border-slate-900 group">
                <Image
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80"
                  alt="Không gian thư giãn tại Nhà Của Ba"
                  fill
                  sizes="(max-w-lg) 100vw, 450px"
                  priority={false}
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Float badge 1 */}
              <motion.div
                initial={{ x: 30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute -right-6 top-1/4 glass-effect px-5 py-3 rounded-2xl flex items-center space-x-3 shadow-xl"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Lắng nghe tiếng sóng
                </span>
              </motion.div>

              {/* Float badge 2 */}
              <motion.div
                initial={{ x: -30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="absolute -left-6 bottom-1/4 glass-effect px-5 py-3 rounded-2xl flex items-center space-x-3 shadow-xl"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Không gian nhiều cây xanh
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
