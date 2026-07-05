"use client"

import * as React from "react"
import { Menu, X, Phone } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { label: "Giới thiệu", href: "#gioi-thieu" },
  { label: "Tiện ích", href: "#tien-ich" },
  { label: "Thư viện", href: "#gallery" },
  { label: "Loại phòng", href: "#phong" },
  { label: "Hỏi đáp", href: "#faq" },
  { label: "Liên hệ", href: "#lien-he" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setIsMobileMenuOpen(false)
    const targetElement = document.querySelector(href)
    if (targetElement) {
      const offset = 80 // Height of header
      const elementPosition = targetElement.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full px-4 sm:px-8 py-4",
          isScrolled
            ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 py-3 shadow-sm"
            : "bg-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex flex-col items-start select-none group"
            onClick={(e) => handleNavClick(e, "#")}
          >
            <span className="font-heading font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white leading-none tracking-tight">
              Nhà Của Ba
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-sans font-semibold text-sky-500 dark:text-sky-400 leading-none mt-1">
              Homestay Cát Tiến
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 transition-colors relative group py-2"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sky-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Action buttons */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <ThemeToggle />
            
            {/* Hotline button */}
            <a
              href="tel:0988227267"
              className="hidden lg:flex items-center space-x-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-sky-500 transition-colors px-3 py-2 rounded-full border border-slate-200 dark:border-slate-800"
            >
              <Phone className="h-3.5 w-3.5 text-sky-500" />
              <span>0988 227 267</span>
            </a>

            {/* Book Now Button */}
            <a
              href="#lien-he"
              onClick={(e) => handleNavClick(e, "#lien-he")}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-bold text-white bg-sky-500 hover:bg-sky-600 dark:bg-sky-600 dark:hover:bg-sky-500 shadow-md shadow-sky-500/20 active:scale-95 transition-all"
            >
              Đặt phòng ngay
            </a>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Slide-out Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-40 md:hidden"
            />

            {/* Menu panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[280px] max-w-[85vw] bg-white dark:bg-slate-950 z-50 p-6 flex flex-col justify-between shadow-2xl border-l border-slate-100 dark:border-slate-800 md:hidden"
            >
              <div className="space-y-8 mt-12">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-900">
                  <span className="font-heading font-bold text-xl text-slate-900 dark:text-white">
                    Menu
                  </span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                <nav className="flex flex-col space-y-4">
                  {NAV_ITEMS.map((item, idx) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="text-base font-semibold text-slate-800 dark:text-slate-200 hover:text-sky-500 dark:hover:text-sky-400 py-2 border-b border-slate-50 dark:border-slate-900 transition-colors"
                    >
                      {item.label}
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="space-y-4 pb-6">
                <a
                  href="tel:0988227267"
                  className="flex items-center justify-center space-x-3 w-full py-3 rounded-2xl border border-slate-200 dark:border-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                >
                  <Phone className="h-4 w-4 text-sky-500" />
                  <span>0988 227 267</span>
                </a>
                
                <a
                  href="#lien-he"
                  onClick={(e) => handleNavClick(e, "#lien-he")}
                  className="flex items-center justify-center w-full py-3 rounded-2xl text-sm font-bold text-white bg-sky-500 hover:bg-sky-600 dark:bg-sky-600 dark:hover:bg-sky-500 shadow-lg shadow-sky-500/10 active:scale-95 transition-all text-center"
                >
                  Đặt phòng ngay
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
