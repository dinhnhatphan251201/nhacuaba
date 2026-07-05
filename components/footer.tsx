"use client"

import React from "react"
import { Phone, MapPin, Heart, ArrowUp } from "lucide-react"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <footer className="relative bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800 overflow-hidden dark:bg-slate-950">
      {/* Decorative ocean wave background effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-950/20 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-800">
          
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <span className="font-heading font-bold text-2xl text-white block">
              Nhà Của Ba Homestay
            </span>
            <p className="text-sm text-slate-400 max-w-sm font-sans leading-relaxed">
              Một không gian sát biển Trung Lương bình yên và nhiều cây xanh. Nơi bạn thức dậy cùng tiếng sóng, ngắm bình minh rực rỡ và tìm lại sự cân bằng, chữa lành tâm hồn giữa thiên nhiên xanh mát.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://www.facebook.com/profile.php?id=100088181430972"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-sky-500 hover:text-white transition-all transform hover:-translate-y-1"
                aria-label="Facebook Page"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a
                href="tel:0988227267"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-sky-500 hover:text-white transition-all transform hover:-translate-y-1"
                aria-label="Hotline 0988227267"
              >
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-heading font-semibold text-lg text-white">
              Đường dẫn nhanh
            </h3>
            <ul className="space-y-2 text-sm font-sans">
              {[
                { label: "Về chúng tôi", href: "#gioi-thieu" },
                { label: "Tiện ích nổi bật", href: "#tien-ich" },
                { label: "Thư viện ảnh", href: "#gallery" },
                { label: "Xem loại phòng", href: "#phong" },
                { label: "Hỏi đáp (FAQ)", href: "#faq" },
                { label: "Đặt phòng liên hệ", href: "#lien-he" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      const target = document.querySelector(link.href)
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
                    }}
                    className="hover:text-sky-400 transition-colors inline-block py-1"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-heading font-semibold text-lg text-white">
              Thông tin liên hệ
            </h3>
            <ul className="space-y-3.5 text-sm font-sans text-slate-400">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  Biển Trung Lương, Cát Tiến, Phù Cát, Bình Định, Việt Nam
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-sky-400 shrink-0" />
                <a href="tel:0988227267" className="hover:text-sky-400 text-white font-semibold transition-colors">
                  0988 227 267
                </a>
              </li>
            </ul>
            <div className="pt-2">
              <span className="text-xs text-sky-400 font-semibold block uppercase tracking-wider">
                Giờ mở cửa
              </span>
              <span className="text-xs text-slate-500 mt-1 block">
                Hỗ trợ đặt phòng 24/7. Check-in: 14:00 | Check-out: 12:00
              </span>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-sans">
          <div className="flex items-center space-x-1 mb-4 sm:mb-0">
            <span>© {new Date().getFullYear()} Nhà Của Ba Homestay. Mọi quyền được bảo lưu.</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="flex items-center text-slate-600 dark:text-slate-500">
              Được thiết kế với <Heart className="h-3 w-3 text-red-500 mx-1 fill-red-500" /> tại Việt Nam
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-slate-800 hover:bg-sky-500 hover:text-white transition-colors group"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-4 w-4 group-hover:animate-bounce" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
