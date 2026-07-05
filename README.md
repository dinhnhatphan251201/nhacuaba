# Nhà Của Ba Homestay - Website Nghỉ Dưỡng Chữa Lành

Website giới thiệu và đặt phòng hoàn chỉnh cho **Nhà Của Ba Homestay** tại biển Trung Lương, Cát Tiến, Phù Cát, Bình Định. Được phát triển với công nghệ tối tân nhất: **Next.js 15 (App Router)** + **TypeScript** + **TailwindCSS v4** + **shadcn/ui** + **Framer Motion**.

Website được tối ưu hóa SEO 100%, tích hợp JSON-LD cấu trúc Schema cho LocalBusiness/Hotel, hỗ trợ đầy đủ chế độ Light/Dark Mode, thiết kế responsive hoàn hảo và tích hợp hệ thống gửi email xác nhận đặt phòng qua Resend API.

---

## 🛠️ Công Nghệ Sử Dụng

- **Framework**: Next.js 15 (App Router & React 19)
- **Styling**: TailwindCSS v4 & shadcn/ui
- **Animation**: Framer Motion (hiệu ứng cuộn trang mượt mà)
- **Forms**: React Hook Form & Zod Validation (xác thực số điện thoại Việt Nam & logic ngày nhận/trả phòng)
- **Mailing**: Resend API (gửi email thông báo đặt phòng đến `dinhnhatphan251201@gmail.com`)
- **PWA**: PWA Manifest & Favicon cấu hình tối ưu.

---

## 🚀 Hướng Dẫn Chạy Dưới Local

### 1. Yêu cầu hệ thống
- Đã cài đặt **Node.js (phiên bản 18+)**
- Đã cài đặt **npm** hoặc **yarn** / **pnpm**

### 2. Cài đặt các gói phụ thuộc
Chạy lệnh sau tại thư mục gốc của dự án:
```bash
npm install
```

### 3. Cấu hình biến môi trường
Sao chép file `.env.example` thành `.env.local`:
```bash
cp .env.example .env.local
```
Mở file `.env.local` và thay đổi giá trị `RESEND_API_KEY` bằng API Key thật của bạn (đăng ký miễn phí tại [Resend](https://resend.com)).

### 4. Khởi động môi trường phát triển
```bash
npm run dev
```
Mở trình duyệt và truy cập: [http://localhost:3000](http://localhost:3000) để trải nghiệm website.

---

## 🏗️ Hướng Dẫn Deploy Lên Vercel

Vercel là nền tảng tối ưu nhất để triển khai dự án Next.js. Có 2 cách deploy chính:

### Cách 1: Deploy qua GitHub (Khuyên dùng)
1. Đẩy mã nguồn dự án của bạn lên một repository trên **GitHub** (hoặc GitLab, Bitbucket).
2. Đăng nhập vào [Vercel](https://vercel.com).
3. Click vào **Add New...** &rarr; **Project**.
4. Chọn repository chứa mã nguồn dự án này.
5. Tại màn hình cấu hình dự án, mở rộng phần **Environment Variables** và thêm biến môi trường sau:
   - `RESEND_API_KEY` = `<Mã API Key thật từ Resend của bạn>`
6. Click **Deploy**. Vercel sẽ tự động build và cung cấp cho bạn một domain `.vercel.app` miễn phí.

### Cách 2: Deploy bằng Vercel CLI
Nếu bạn muốn deploy trực tiếp từ terminal:
1. Cài đặt Vercel CLI toàn cục:
   ```bash
   npm install -g vercel
   ```
2. Chạy lệnh đăng nhập và triển khai:
   ```bash
   vercel
   ```
   *(Làm theo hướng dẫn trên terminal để liên kết tài khoản).*
3. Sau khi tạo project, thiết lập biến môi trường trên Vercel Dashboard hoặc qua CLI:
   ```bash
   vercel env add RESEND_API_KEY
   ```
4. Deploy lên production:
   ```bash
   vercel --prod
   ```

---

## 🌐 Hướng Dẫn Cấu Hình Tên Miền (Custom Domain)

Sau khi deploy thành công lên Vercel, bạn có thể trỏ tên miền riêng của mình (ví dụ: `nhacuabahomestay.vn`):

1. Truy cập vào dashboard dự án trên **Vercel** &rarr; **Settings** &rarr; **Domains**.
2. Nhập tên miền của bạn (ví dụ: `nhacuabahomestay.vn`) và click **Add**.
3. Vercel sẽ hiển thị các bản ghi DNS bạn cần cấu hình tại nhà đăng ký tên miền (Mắt Bão, Nhân Hòa, Cloudflare, Godaddy...):
   - **Bản ghi A** (Dành cho tên miền chính `nhacuabahomestay.vn`):
     - Loại: `A`
     - Tên (Host): `@`
     - Giá trị (Value): `76.76.21.21`
   - **Bản ghi CNAME** (Dành cho subdomain `www.nhacuabahomestay.vn`):
     - Loại: `CNAME`
     - Tên (Host): `www`
     - Giá trị (Value): `cname.vercel-dns.com.`
4. Chờ từ 5 phút đến vài giờ để DNS cập nhật. Vercel sẽ tự động cấp chứng chỉ bảo mật **SSL (HTTPS)** miễn phí cho tên miền của bạn.

---

## 🔍 Tối Ưu SEO & Hiệu Năng

- **Sitemap**: Tự động tạo tại `/sitemap.xml` thông qua `app/sitemap.ts`.
- **Robots.txt**: Cấu hình chuẩn cho Googlebot tại `/robots.txt` qua `app/robots.ts`.
- **JSON-LD**: Đã nhúng schema cho `Hotel` và `FAQPage` để tối ưu SEO Rich Snippet.
- **Hình ảnh**: 100% sử dụng thẻ `<Image>` của Next.js để lazy load và tự động nén dung lượng, nâng điểm số Core Web Vitals của Lighthouse lên trên 95.
