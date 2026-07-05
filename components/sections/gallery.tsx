"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Maximize2, ChevronLeft, ChevronRight, X } from "lucide-react"

const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    alt: "Bãi cát vàng mịn màng tại biển Trung Lương",
    category: "Cảnh biển",
    aspect: "aspect-video",
  },
  {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    alt: "Không gian hiên nhà đón gió biển Nhà Của Ba",
    category: "Ngoại thất",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
    alt: "Phòng nghỉ phong cách nhiệt đới ấm áp",
    category: "Phòng ngủ",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
    alt: "Bàn trà nhỏ ngắm biển xanh rì rào",
    category: "Ngoại thất",
    aspect: "aspect-[4/3]",
  },
  {
    src: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80",
    alt: "Bình minh rạng rỡ từ phía đại dương",
    category: "Cảnh biển",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    alt: "Không gian chuẩn bị tiệc BBQ ngoài trời",
    category: "Trải nghiệm",
    aspect: "aspect-video",
  },
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    alt: "Khu vườn đầy cây xanh xung quanh homestay",
    category: "Ngoại thất",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=800&q=80",
    alt: "Làn sóng xanh vỗ bờ cát thơ mộng",
    category: "Cảnh biển",
    aspect: "aspect-[4/3]",
  },
]

const CATEGORIES = ["Tất cả", "Cảnh biển", "Phòng ngủ", "Ngoại thất", "Trải nghiệm"]

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState("Tất cả")
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const filteredImages = selectedCategory === "Tất cả"
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter((img) => img.category === selectedCategory)

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (activeIndex !== null) {
      const prevIndex = activeIndex === 0 ? filteredImages.length - 1 : activeIndex - 1
      setActiveIndex(prevIndex)
    }
  }

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (activeIndex !== null) {
      const nextIndex = activeIndex === filteredImages.length - 1 ? 0 : activeIndex + 1
      setActiveIndex(nextIndex)
    }
  }

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4 max-w-xl">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-sky-500">
              Thư viện hình ảnh
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
              Góc nhỏ an yên đón gió lành
            </h2>
          </div>

          {/* Filter Categories */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat)
                  setActiveIndex(null)
                }}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? "bg-sky-500 text-white shadow-md shadow-sky-500/20"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid (CSS Columns structure) */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, index) => {
              // Find real index inside the filtered array
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={img.src}
                  className={`break-inside-avoid relative rounded-[1.5rem] overflow-hidden group shadow-sm hover:shadow-lg border border-slate-100 dark:border-slate-800 cursor-pointer ${img.aspect}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-w-sm) 100vw, (max-w-md) 50vw, (max-w-lg) 33vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                    <div className="text-center p-4">
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white mx-auto mb-2 group-hover:scale-110 transition-transform duration-300">
                        <Maximize2 className="h-4 w-4" />
                      </div>
                      <p className="text-xs font-semibold text-sky-200 uppercase tracking-widest">
                        {img.category}
                      </p>
                      <p className="text-sm font-semibold text-white mt-1 line-clamp-2 px-2">
                        {img.alt}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Dialog (using shadcn dialog) */}
      <Dialog open={activeIndex !== null} onOpenChange={(open) => !open && setActiveIndex(null)}>
        {activeIndex !== null && (
          <DialogContent className="max-w-5xl bg-slate-950/95 border-none p-0 flex items-center justify-center overflow-hidden h-[85vh] outline-none">
            {/* SEO accessibility requirements */}
            <DialogTitle className="sr-only">
              Xem hình ảnh chi tiết
            </DialogTitle>
            <DialogDescription className="sr-only">
              {filteredImages[activeIndex]?.alt || "Hình ảnh homestay"}
            </DialogDescription>

            <button
              onClick={() => setActiveIndex(null)}
              className="absolute right-4 top-4 z-50 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Đóng ảnh"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous Button */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Ảnh trước"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Image Container */}
            <div className="relative w-full h-full flex items-center justify-center px-12 py-8">
              <div className="relative max-w-full max-h-full aspect-[4/3] w-[900px] h-[675px]">
                <Image
                  src={filteredImages[activeIndex].src}
                  alt={filteredImages[activeIndex].alt}
                  fill
                  priority
                  className="object-contain"
                />
              </div>

              {/* Caption */}
              <div className="absolute bottom-6 left-12 right-12 text-center text-white bg-slate-950/60 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 max-w-2xl mx-auto">
                <span className="text-[10px] uppercase font-semibold text-sky-400 tracking-wider">
                  {filteredImages[activeIndex].category}
                </span>
                <p className="text-sm font-sans mt-0.5">
                  {filteredImages[activeIndex].alt}
                </p>
              </div>
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Ảnh sau"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </DialogContent>
        )}
      </Dialog>
    </section>
  )
}
