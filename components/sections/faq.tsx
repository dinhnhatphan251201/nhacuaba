"use client"

import React from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { motion } from "framer-motion"

const FAQ_ITEMS = [
  {
    value: "faq-1",
    question: "Nhà Của Ba Homestay cách trung tâm Quy Nhơn bao xa?",
    answer: "Homestay nằm tại biển Trung Lương, Cát Tiến, Phù Cát, cách trung tâm thành phố Quy Nhơn khoảng 25km về phía Bắc (tầm 30-40 phút lái xe dọc theo quốc lộ 19B tuyệt đẹp). Vị trí này rất gần với các điểm du lịch nổi tiếng như Khu dã ngoại Trung Lương, Chùa Linh Phong (Tượng Phật ngồi lớn nhất Đông Nam Á) và Kỳ Co - Eo Gió."
  },
  {
    value: "faq-2",
    question: "Thời gian Check-in và Check-out tại homestay như thế nào?",
    answer: "Giờ Check-in chuẩn là từ 14:00 và giờ Check-out là trước 12:00 trưa hôm sau. Trong trường hợp bạn muốn nhận phòng sớm hoặc trả muộn, vui lòng thông báo trước cho chúng mình để sắp xếp nếu phòng trống (có thể có phụ phí nhỏ tùy vào tình trạng phòng thực tế)."
  },
  {
    value: "faq-3",
    question: "Homestay có hỗ trợ tổ chức tiệc nướng BBQ ngoài trời không?",
    answer: "Có, Nhà Của Ba hỗ trợ chuẩn bị đầy đủ bếp nướng BBQ ngoài trời, khay nướng, kẹp và củi than. Bạn có thể tự mua hải sản tươi sống tại chợ Cát Tiến buổi sớm với giá siêu rẻ, chúng mình sẵn sàng hỗ trợ mượn bát đĩa và không gian chế biến thoải mái."
  },
  {
    value: "faq-4",
    question: "Chính sách đặt cọc và thanh toán ra sao?",
    answer: "Để đảm bảo giữ phòng chắc chắn cho chuyến đi của bạn, chúng mình áp dụng hình thức đặt cọc trước 50% tiền phòng qua chuyển khoản. Số tiền còn lại bạn sẽ thanh toán trực tiếp khi check-in tại homestay bằng tiền mặt hoặc chuyển khoản."
  },
  {
    value: "faq-5",
    question: "Phương tiện di chuyển đến homestay nào là thuận tiện nhất?",
    answer: "Từ sân bay Phù Cát, bạn chỉ mất khoảng 20 phút đi xe taxi để đến homestay (tầm 15km). Nếu đi từ ga Diêu Trì hoặc trung tâm Quy Nhơn, bạn có thể thuê xe máy đi dọc cầu Thị Nại ngắm biển, hoặc đi taxi/ô tô cá nhân có bãi đậu xe rộng rãi an toàn ngay trước cửa homestay."
  }
]

export function FaqSection() {
  // Generate JSON-LD schema dynamically
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_ITEMS.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  }

  return (
    <section id="faq" className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-900/50 relative overflow-hidden">
      {/* Dynamic schema injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-sky-500">
            Giải đáp thắc mắc
          </span>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
            Những điều bạn thường hỏi
          </h2>
        </div>

        {/* Accordion List */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-slate-950 p-6 sm:p-10 rounded-[2rem] border border-slate-100 dark:border-slate-800/80 shadow-sm"
        >
          <Accordion className="w-full space-y-2">
            {FAQ_ITEMS.map((item) => (
              <AccordionItem
                key={item.value}
                value={item.value}
                className="border-b border-slate-100 dark:border-slate-800/80 px-2 py-1"
              >
                <AccordionTrigger className="text-left font-heading font-semibold text-base sm:text-lg text-slate-800 dark:text-white hover:text-sky-500 hover:no-underline py-4">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 dark:text-slate-400 font-sans text-sm sm:text-base font-light leading-relaxed pb-4">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
