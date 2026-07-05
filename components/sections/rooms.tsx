"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Check, ArrowRight } from "lucide-react"

import Link from "next/link"
import { ROOMS } from "@/lib/rooms"

export function RoomsSection() {
  const handleBookRoom = (roomName: string) => {
    // Dispatch a custom event to change room type in contact form
    const event = new CustomEvent("select-room", { detail: roomName })
    window.dispatchEvent(event)

    // Scroll to contact form
    const target = document.querySelector("#lien-he")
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
    <section id="phong" className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-sky-500">
            Các loại phòng nghỉ
          </span>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
            Nơi dừng chân vỗ về giấc ngủ
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-sans font-light max-w-2xl mx-auto">
            Mỗi căn phòng được thiết kế tối giản, tinh tế, ưu tiên chất liệu tự nhiên và các ô cửa kính lớn để bạn luôn kết nối được với đại dương rộng lớn.
          </p>
        </div>

        {/* Room Cards Stack */}
        <div className="space-y-16">
          {ROOMS.map((room, idx) => {
            const isEven = idx % 2 === 0
            return (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col lg:flex-row gap-10 lg:gap-16 items-stretch ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Room Image - Left/Right */}
                <div className="lg:w-1/2 relative aspect-[4/3] sm:aspect-[16/10] rounded-[2rem] overflow-hidden shadow-xl border border-slate-100 dark:border-slate-800 group">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    sizes="(max-w-lg) 100vw, 600px"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  {/* Floating pricing badge */}
                  <div className="absolute top-6 left-6 glass-effect px-5 py-2.5 rounded-2xl shadow-lg border border-white/20">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block leading-none">Giá từ</span>
                    <span className="font-heading text-lg sm:text-xl font-bold text-sky-500 mt-1 block">
                      {room.price}đ <span className="text-xs font-normal text-slate-500">/đêm</span>
                    </span>
                  </div>
                </div>

                {/* Room Details - Right/Left */}
                <div className="lg:w-1/2 flex flex-col justify-between py-2 space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-sky-500 dark:text-sky-400 uppercase tracking-widest">
                        {room.englishName}
                      </span>
                      <h3 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                        {room.name}
                      </h3>
                    </div>

                    <div className="flex items-center space-x-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <span>Diện tích: {room.size}</span>
                      <span>•</span>
                      <span>Sức chứa: {room.capacity}</span>
                    </div>

                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-sans font-light leading-relaxed">
                      {room.desc}
                    </p>

                    {/* Amenities list */}
                    <div className="grid grid-cols-2 gap-3 pt-4">
                      {room.amenities.map((amenity, index) => (
                        <div key={index} className="flex items-center space-x-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans">
                          <Check className="h-4 w-4 text-sky-500 shrink-0" />
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => handleBookRoom(room.name)}
                      className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-xs font-bold text-white bg-sky-500 hover:bg-sky-600 active:scale-95 shadow-md shadow-sky-500/10 transition-all group w-full sm:w-auto"
                    >
                      <span>Chọn phòng & Đặt ngay</span>
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <Link
                      href={`/phong/${room.id}`}
                      className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 dark:text-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 active:scale-95 transition-all w-full sm:w-auto"
                    >
                      Xem chi tiết
                    </Link>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
