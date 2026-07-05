import { z } from "zod"

// Helper to validate Vietnamese phone numbers
const phoneRegex = /(84|0[3|5|7|8|9])+([0-9]{8})\b/

export const contactSchema = z.object({
  fullName: z
    .string()
    .min(2, "Họ và tên phải có ít nhất 2 ký tự")
    .max(50, "Họ và tên không được vượt quá 50 ký tự")
    .trim(),
  phone: z
    .string()
    .regex(phoneRegex, "Số điện thoại Việt Nam không hợp lệ (ví dụ: 0988227267)"),
  email: z
    .string()
    .email("Email không hợp lệ (ví dụ: khachhang@gmail.com)")
    .trim()
    .toLowerCase(),
  checkIn: z
    .string()
    .min(1, "Vui lòng chọn ngày nhận phòng"),
  checkOut: z
    .string()
    .min(1, "Vui lòng chọn ngày trả phòng"),
  guests: z
    .number({ message: "Số lượng khách phải là số" })
    .int("Số lượng khách phải là số nguyên")
    .min(1, "Tối thiểu phải có 1 khách")
    .max(20, "Tối đa 20 khách. Nếu đông hơn vui lòng liên hệ trực tiếp"),
  roomType: z
    .string()
    .min(1, "Vui lòng chọn loại phòng"),
  note: z
    .string()
    .max(300, "Ghi chú không được vượt quá 300 ký tự")
    .optional()
    .or(z.literal("")),
}).refine(
  (data) => {
    if (!data.checkIn || !data.checkOut) return true
    const start = new Date(data.checkIn)
    const end = new Date(data.checkOut)
    return end > start
  },
  {
    message: "Ngày trả phòng phải sau ngày nhận phòng",
    path: ["checkOut"],
  }
)

export type ContactInput = z.infer<typeof contactSchema>
