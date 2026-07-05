"use client"

import React from "react"
import { Star } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"

const REVIEWS = [
  {
    name: "Nguyễn Phương Anh",
    role: "Khách du lịch từ Hà Nội",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80",
    rating: 5,
    comment: "Không gian thực sự chữa lành! Đêm ngủ say sưa dưới tiếng sóng vỗ rì rào. Sáng sớm mở cửa phòng ra là đón trọn rực rỡ của bình minh biển Trung Lương. Ba chủ nhà siêu nhiệt tình, cho tụi mình mượn lò nướng làm tiệc hải sản ngon tuyệt."
  },
  {
    name: "Trần Minh Khoa",
    role: "Nhiếp ảnh gia tự do, TP.HCM",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80",
    rating: 5,
    comment: "Nếu bạn đang tìm một homestay sát biển đúng nghĩa, thiết kế mộc mạc tinh tế và xung quanh đầy ắp cây xanh, hãy chọn nơi này. Ánh sáng ở đây vào lúc hoàng hôn cực kỳ lãng mạn. Tôi đã chụp được rất nhiều tấm hình sống ảo ưng ý."
  },
  {
    name: "Lê Thùy Trang",
    role: "Gia đình nghỉ dưỡng từ Quy Nhơn",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&h=100&q=80",
    rating: 5,
    comment: "Tôi đã đưa ba mẹ đến đây nghỉ ngơi cuối tuần và mọi người đều vô cùng hài lòng. Không gian mát mẻ, phòng Bungalow cực kỳ yên tĩnh và riêng tư. Ba mẹ tôi rất thích khoảng hiên nhiều hoa cỏ và tiếng chim hót líu lo mỗi sớm."
  }
]

export function ReviewsSection() {
  return (
    <section className="py-24 sm:py-32 bg-background relative overflow-hidden">
      {/* Decorative ocean wave background effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-200/10 dark:bg-sky-950/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-sky-500">
            Khách hàng nói gì về Ba
          </span>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
            Những chia sẻ đong đầy yêu thương
          </h2>
        </div>

        {/* Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((rev, index) => (
            <motion.div
              key={rev.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative p-8 rounded-[2rem] bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-6">
                {/* 5 Stars */}
                <div className="flex space-x-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-sm sm:text-base font-sans font-light text-slate-600 dark:text-slate-300 leading-relaxed italic">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center space-x-4 pt-8 mt-6 border-t border-slate-100 dark:border-slate-800/80">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-slate-200/50 dark:border-slate-800">
                  <Image
                    src={rev.avatar}
                    alt={rev.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-slate-900 dark:text-white">
                    {rev.name}
                  </h4>
                  <span className="text-[11px] font-sans text-slate-500 dark:text-slate-400">
                    {rev.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
