"use client"

import React, { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { motion } from "framer-motion"
import confetti from "canvas-confetti"
import { toast } from "sonner"
import { Phone, Calendar, Users, Home, Mail, FileText, Send, Loader2 } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { contactSchema, type ContactInput } from "@/lib/validations"

const ROOM_OPTIONS = [
  "Phòng Đôi Hướng Biển",
  "Bungalow Sân Vườn View Biển",
  "Phòng Gia Đình Sát Biển",
]

export function ContactSection() {
  const [isPending, setIsPending] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      checkIn: "",
      checkOut: "",
      guests: 2,
      roomType: "",
      note: "",
    },
  })

  // Listen to select-room event dispatched from Rooms Section
  useEffect(() => {
    const handleSelectRoom = (e: Event) => {
      const customEvent = e as CustomEvent<string>
      setValue("roomType", customEvent.detail, { shouldValidate: true })
    }
    window.addEventListener("select-room", handleSelectRoom)
    return () => window.removeEventListener("select-room", handleSelectRoom)
  }, [setValue])

  const onSubmit = async (data: ContactInput) => {
    setIsPending(true)
    const toastId = toast.loading("Đang gửi yêu cầu đặt phòng của bạn...")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Gửi yêu cầu thất bại")
      }

      // Success
      toast.success("Đặt phòng thành công! Chúng mình sẽ sớm liên hệ lại với bạn.", {
        id: toastId,
        duration: 5000,
      })

      // Pop confetti
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#0ea5e9", "#38bdf8", "#fde68a", "#10b981"],
      })

      reset()
    } catch (error) {
      console.error(error)
      const errorMessage = error instanceof Error ? error.message : "Đã xảy ra lỗi không xác định"
      toast.error(errorMessage || "Đã xảy ra lỗi. Vui lòng gọi trực tiếp hotline: 0988 227 267", {
        id: toastId,
      })
    } finally {
      setIsPending(false)
    }
  }

  return (
    <section id="lien-he" className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-900/50 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-sky-200/30 dark:bg-sky-950/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-amber-200/20 dark:bg-amber-950/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-sky-500">
            Giữ chỗ trú ẩn
          </span>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
            Đặt phòng cùng Ba
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-sans font-light">
            Hãy để lại thông tin nghỉ dưỡng của bạn. Chúng mình sẽ liên hệ điện thoại trực tiếp hoặc qua Zalo/Email trong vòng vài giờ để xác nhận phòng trống.
          </p>
        </div>

        {/* Contact Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white dark:bg-slate-950 p-8 sm:p-12 rounded-[2.5rem] border border-slate-100 dark:border-slate-800/80 shadow-xl"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 font-sans">
            
            {/* Row 1: Name, Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center space-x-1">
                  <span>Họ và Tên</span>
                </label>
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="Nguyễn Văn A"
                    {...register("fullName")}
                    className={`pl-10 rounded-xl h-11 border-slate-200 dark:border-slate-800 ${
                      errors.fullName ? "border-red-500 ring-red-500/20" : ""
                    }`}
                  />
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Users className="h-4 w-4" />
                  </div>
                </div>
                {errors.fullName && (
                  <p className="text-xs text-red-500 font-medium">{errors.fullName.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center space-x-1">
                  <span>Số Điện Thoại (Zalo)</span>
                </label>
                <div className="relative">
                  <Input
                    type="tel"
                    placeholder="0988 227 267"
                    {...register("phone")}
                    className={`pl-10 rounded-xl h-11 border-slate-200 dark:border-slate-800 ${
                      errors.phone ? "border-red-500 ring-red-500/20" : ""
                    }`}
                  />
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Phone className="h-4 w-4" />
                  </div>
                </div>
                {errors.phone && (
                  <p className="text-xs text-red-500 font-medium">{errors.phone.message}</p>
                )}
              </div>
            </div>

            {/* Row 2: Email, Room Type */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Địa Chỉ Email
                </label>
                <div className="relative">
                  <Input
                    type="email"
                    placeholder="khachhang@gmail.com"
                    {...register("email")}
                    className={`pl-10 rounded-xl h-11 border-slate-200 dark:border-slate-800 ${
                      errors.email ? "border-red-500 ring-red-500/20" : ""
                    }`}
                  />
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Mail className="h-4 w-4" />
                  </div>
                </div>
                {errors.email && (
                  <p className="text-xs text-red-500 font-medium">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Loại Phòng Nghỉ
                </label>
                <div className="relative">
                  <select
                    {...register("roomType")}
                    className={`w-full h-11 pl-10 pr-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 ${
                      errors.roomType ? "border-red-500 ring-red-500/20" : ""
                    }`}
                  >
                    <option value="" disabled>-- Chọn loại phòng --</option>
                    {ROOM_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Home className="h-4 w-4" />
                  </div>
                </div>
                {errors.roomType && (
                  <p className="text-xs text-red-500 font-medium">{errors.roomType.message}</p>
                )}
              </div>
            </div>

            {/* Row 3: Check-in, Check-out, Guest Count */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Ngày Nhận Phòng
                </label>
                <div className="relative">
                  <Input
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    {...register("checkIn")}
                    className={`pl-10 rounded-xl h-11 border-slate-200 dark:border-slate-800 ${
                      errors.checkIn ? "border-red-500 ring-red-500/20" : ""
                    }`}
                  />
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Calendar className="h-4 w-4" />
                  </div>
                </div>
                {errors.checkIn && (
                  <p className="text-xs text-red-500 font-medium">{errors.checkIn.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Ngày Trả Phòng
                </label>
                <div className="relative">
                  <Input
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    {...register("checkOut")}
                    className={`pl-10 rounded-xl h-11 border-slate-200 dark:border-slate-800 ${
                      errors.checkOut ? "border-red-500 ring-red-500/20" : ""
                    }`}
                  />
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Calendar className="h-4 w-4" />
                  </div>
                </div>
                {errors.checkOut && (
                  <p className="text-xs text-red-500 font-medium">{errors.checkOut.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Số Lượng Khách
                </label>
                <div className="relative">
                  <Input
                    type="number"
                    min={1}
                    max={20}
                    {...register("guests", { valueAsNumber: true })}
                    className={`pl-10 rounded-xl h-11 border-slate-200 dark:border-slate-800 ${
                      errors.guests ? "border-red-500 ring-red-500/20" : ""
                    }`}
                  />
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Users className="h-4 w-4" />
                  </div>
                </div>
                {errors.guests && (
                  <p className="text-xs text-red-500 font-medium">{errors.guests.message}</p>
                )}
              </div>
            </div>

            {/* Note area */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Ghi Chú Đặc Biệt / Lời Nhắn
              </label>
              <div className="relative">
                <Textarea
                  placeholder="Ghi chú thời gian checkin dự kiến hoặc yêu cầu đặc biệt của bạn (ví dụ: cần lò nướng BBQ sớm, phòng trăng mật...)"
                  {...register("note")}
                  className={`pl-10 rounded-xl min-h-[100px] border-slate-200 dark:border-slate-800 py-3 ${
                    errors.note ? "border-red-500 ring-red-500/20" : ""
                  }`}
                />
                <div className="absolute left-3 top-4.5 text-slate-400">
                  <FileText className="h-4 w-4" />
                </div>
              </div>
              {errors.note && (
                <p className="text-xs text-red-500 font-medium">{errors.note.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isPending}
                className="w-full flex items-center justify-center space-x-2 py-4 rounded-full text-sm font-bold text-white bg-sky-500 hover:bg-sky-600 disabled:bg-slate-300 dark:disabled:bg-slate-800 dark:disabled:text-slate-600 active:scale-98 shadow-lg shadow-sky-500/20 active:shadow-md transition-all cursor-pointer"
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Đang gửi yêu cầu...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Xác nhận & Gửi yêu cầu đặt phòng</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
