import { NextResponse } from "next/server"
import { resend } from "@/lib/resend"
import { contactSchema } from "@/lib/validations"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Server-side validation using Zod
    const validation = contactSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { error: "Dữ liệu không hợp lệ", details: validation.error.format() },
        { status: 400 }
      )
    }

    const { fullName, phone, email, checkIn, checkOut, guests, roomType, note } = validation.data

    const formatVietnameseDate = (dateStr: string) => {
      const d = new Date(dateStr)
      return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`
    }

    const formattedCheckIn = formatVietnameseDate(checkIn)
    const formattedCheckOut = formatVietnameseDate(checkOut)

    // Calculate stay duration
    const date1 = new Date(checkIn)
    const date2 = new Date(checkOut)
    const diffTime = Math.abs(date2.getTime() - date1.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    // Create styled HTML email content
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Yêu Cầu Đặt Phòng Mới</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; color: #0f172a; margin: 0; padding: 20px; }
          .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); }
          .header { background-color: #0ea5e9; padding: 24px; text-align: center; }
          .header h1 { color: #ffffff; margin: 0; font-size: 20px; font-weight: bold; letter-spacing: 0.05em; text-transform: uppercase; }
          .content { padding: 32px 24px; }
          .welcome-text { font-size: 16px; font-weight: 500; margin-bottom: 24px; }
          .info-table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
          .info-table td { padding: 12px 8px; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
          .info-table td.label { font-weight: bold; color: #64748b; width: 160px; }
          .info-table td.value { color: #0f172a; font-weight: 500; }
          .note-box { background-color: #f8fafc; border-left: 4px solid #38bdf8; padding: 16px; border-radius: 0 8px 8px 0; margin-bottom: 24px; font-size: 14px; color: #334155; line-height: 1.5; }
          .actions { text-align: center; }
          .btn { display: inline-block; background-color: #0ea5e9; color: #ffffff !important; font-weight: bold; text-decoration: none; padding: 12px 24px; border-radius: 9999px; font-size: 14px; margin: 0 8px; box-shadow: 0 2px 4px rgba(14, 165, 233, 0.2); }
          .btn-secondary { background-color: #38bdf8; }
          .footer { text-align: center; font-size: 12px; color: #94a3b8; padding: 24px; background-color: #f8fafc; border-top: 1px solid #e2e8f0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Nhà Của Ba Homestay</h1>
          </div>
          <div class="content">
            <p class="welcome-text">Xin chào Ba,</p>
            <p style="font-size: 14px; line-height: 1.5; color: #475569; margin-bottom: 24px;">Hệ thống vừa nhận được một yêu cầu đặt phòng mới từ website. Dưới đây là thông tin chi tiết của khách hàng:</p>
            
            <table class="info-table">
              <tr>
                <td class="label">Khách hàng</td>
                <td class="value">${fullName}</td>
              </tr>
              <tr>
                <td class="label">Số điện thoại</td>
                <td class="value">
                  <a href="tel:${phone}" style="color: #0ea5e9; text-decoration: none; font-weight: bold;">${phone}</a>
                </td>
              </tr>
              <tr>
                <td class="label">Email</td>
                <td class="value">${email}</td>
              </tr>
              <tr>
                <td class="label">Loại phòng chọn</td>
                <td class="value" style="color: #0ea5e9; font-weight: bold;">${roomType}</td>
              </tr>
              <tr>
                <td class="label">Thời gian trú ngụ</td>
                <td class="value">${formattedCheckIn} &rarr; ${formattedCheckOut} (${diffDays} đêm)</td>
              </tr>
              <tr>
                <td class="label">Số khách trú ngụ</td>
                <td class="value">${guests} người</td>
              </tr>
            </table>

            ${
              note
                ? `
            <div style="font-size: 12px; font-weight: bold; color: #64748b; margin-bottom: 8px; text-transform: uppercase;">Lời nhắn từ khách:</div>
            <div class="note-box">${note.replace(/\n/g, "<br>")}</div>
            `
                : ""
            }

            <div class="actions" style="margin-top: 32px;">
              <a href="tel:${phone}" class="btn">Gọi điện xác nhận</a>
            </div>
          </div>
          <div class="footer">
            Thư được tự động gửi từ hệ thống Website Nhà Của Ba Homestay Cát Tiến.<br>
            Biển Trung Lương, Cát Tiến, Phù Cát, Bình Định.
          </div>
        </div>
      </body>
      </html>
    `

    // Send email using Resend
    const data = await resend.emails.send({
      from: "Nha Cua Ba Website <onboarding@resend.dev>", // Mặc định của Resend test mode, có thể thay đổi sau khi domain được xác thực
      to: "dinhnhatphan251201@gmail.com",
      subject: `[Đặt Phòng Mới] ${fullName} - ${roomType} (${formattedCheckIn})`,
      html: htmlContent,
      replyTo: email,
    })

    return NextResponse.json({ success: true, message: "Yêu cầu đặt phòng đã gửi thành công", data })
  } catch (error) {
    console.error("Gửi email thất bại:", error)
    const errorMessage = error instanceof Error ? error.message : "Lỗi không xác định"
    return NextResponse.json(
      { error: "Không thể xử lý yêu cầu đặt phòng", details: errorMessage },
      { status: 500 }
    )
  }
}
