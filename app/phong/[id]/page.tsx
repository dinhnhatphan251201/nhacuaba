import { ROOMS } from "@/lib/rooms"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Check, ArrowLeft, ArrowRight, Waves } from "lucide-react"

export async function generateStaticParams() {
  return ROOMS.map((room) => ({
    id: room.id,
  }))
}

export default async function RoomDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const room = ROOMS.find((r) => r.id === id)

  if (!room) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-20">
      {/* Header/Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <Image
          src={room.image}
          alt={room.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]"></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
          <Link
            href="/#phong"
            className="inline-flex items-center text-sm font-medium text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lại danh sách phòng
          </Link>
          <span className="block text-sm sm:text-base font-bold text-sky-400 uppercase tracking-widest mb-3">
            {room.englishName}
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            {room.name}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm font-medium text-white/90">
            <span className="flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-sky-500 mr-2"></span>{room.size}</span>
            <span className="flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-sky-500 mr-2"></span>{room.capacity}</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Left Column: Details */}
          <div className="lg:w-2/3 space-y-16">
            
            {/* Overview */}
            <div>
              <h2 className="font-heading text-3xl font-bold text-slate-900 dark:text-white mb-6">
                Tổng quan
              </h2>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-sans font-light leading-relaxed">
                {room.longDesc || room.desc}
              </p>
            </div>

            {/* Key Features */}
            {room.features && (
              <div>
                <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-6">
                  Đặc điểm nổi bật
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {room.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center p-4 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
                      <div className="h-10 w-10 rounded-full bg-sky-50 dark:bg-sky-500/10 flex items-center justify-center mr-4 shrink-0">
                        <Waves className="h-5 w-5 text-sky-500" />
                      </div>
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{feature.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Gallery */}
            {room.gallery && (
              <div>
                <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-6">
                  Thư viện ảnh
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {room.gallery.map((img, idx) => (
                    <div key={idx} className={`relative rounded-2xl overflow-hidden aspect-[4/3] ${idx === 0 ? 'sm:col-span-2 sm:aspect-[21/9]' : ''}`}>
                      <Image
                        src={img}
                        alt={`${room.name} image ${idx + 1}`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-700"
                        sizes="(max-w-768px) 100vw, 800px"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Full Amenities */}
            <div>
              <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-6">
                Tiện nghi phòng
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                {room.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-start space-x-3 text-slate-600 dark:text-slate-300">
                    <Check className="h-5 w-5 text-sky-500 shrink-0 mt-0.5" />
                    <span className="text-base">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Booking Card (Sticky) */}
          <div className="lg:w-1/3">
            <div className="sticky top-28 glass-effect rounded-[2rem] p-6 sm:p-8 border border-white/40 dark:border-slate-700 shadow-xl shadow-slate-200/50 dark:shadow-none">
              <div className="mb-6">
                <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 block mb-1">Giá mỗi đêm từ</span>
                <div className="flex items-baseline">
                  <span className="font-heading text-4xl font-bold text-sky-500">{room.price}đ</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center py-3 border-b border-slate-100 dark:border-slate-700">
                  <span className="text-sm text-slate-500 dark:text-slate-400">Diện tích</span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">{room.size}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-slate-100 dark:border-slate-700">
                  <span className="text-sm text-slate-500 dark:text-slate-400">Sức chứa</span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">{room.capacity}</span>
                </div>
              </div>

              <Link
                href={`/#lien-he`}
                className="flex items-center justify-center w-full px-8 py-4 rounded-full text-sm font-bold text-white bg-sky-500 hover:bg-sky-600 active:scale-95 shadow-md shadow-sky-500/20 transition-all group"
              >
                <span>Đặt phòng ngay</span>
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <p className="text-xs text-center text-slate-500 dark:text-slate-400 mt-4 font-light">
                Chưa bao gồm phụ thu Lễ/Tết và các dịp đặc biệt.
              </p>
            </div>
          </div>
          
        </div>
      </section>
    </main>
  )
}
