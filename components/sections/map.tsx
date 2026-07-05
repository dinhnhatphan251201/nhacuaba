"use client"

import React from "react"
import { MapPin, Compass, Navigation } from "lucide-react"
import { motion } from "framer-motion"

export function MapSection() {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Map Info - Left */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-4">
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-sky-500">
                Vị trí của chúng mình
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                Dễ dàng tìm đường tìm bình yên
              </h2>
            </div>
            
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-sans font-light leading-relaxed">
              Tọa lạc ngay cạnh bãi biển Trung Lương hoang sơ thơ mộng thuộc thị trấn Cát Tiến, Phù Cát. Nhà Của Ba Homestay là điểm nghỉ dưỡng biệt lập nhưng cực kỳ thuận tiện để ghé thăm các danh lam thắng cảnh xung quanh.
            </p>

            {/* Quick directions pointers */}
            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-start space-x-3 text-sm">
                <MapPin className="h-5 w-5 text-sky-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-slate-800 dark:text-slate-200">Địa chỉ chính xác</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Khu vực biển Trung Lương, Cát Tiến, Phù Cát, Bình Định.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-sm">
                <Compass className="h-5 w-5 text-sky-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-slate-800 dark:text-slate-200">Lân cận homestay</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Cách Khu dã ngoại Trung Lương 300m, cách Tượng Phật ngồi Linh Phong 1.5km.</p>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=C%C3%A1t+Ti%E1%BA%BFn,+Ph%C3%B9+C%C3%A1t,+B%C3%ACnh+%C4%90%E1%BB%8Bnh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-xs font-bold text-sky-500 hover:text-sky-600 transition-colors uppercase tracking-wider pt-2"
            >
              <Navigation className="h-4 w-4" />
              <span>Mở bằng Google Maps</span>
            </a>
          </div>

          {/* Map Iframe - Right */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="w-full aspect-[16/10] sm:aspect-[16/9] rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-100 dark:border-slate-800 relative z-10"
            >
              <iframe
                title="Bản đồ vị trí Nhà Của Ba Homestay"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15486.291772635397!2d109.27786419139369!3d13.93920958117769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3140134444444445%3A0x673dbb1e4f4fb0df!2zQ8OhdCBUaeG6v24sIFBow5kgQ8OhdCwgQsOsbmggxJDhu4tuaCwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2s!4v1700000000000!5m2!1svi!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale dark:invert-[0.9] dark:hue-rotate-180 transition-all"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
