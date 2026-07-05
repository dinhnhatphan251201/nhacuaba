import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin", "vietnamese"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Nhà Của Ba Homestay | Homestay Sát Biển Trung Lương Cát Tiến Bình Định",
    template: "%s | Nhà Của Ba Homestay",
  },
  description: "Trải nghiệm không gian nghỉ dưỡng chữa lành sát biển Trung Lương, Cát Tiến, Phù Cát, Bình Định. Nhà Của Ba Homestay mang lại sự yên bình, view biển tuyệt đẹp, tiệc nướng BBQ và ngắm bình minh trọn vẹn.",
  keywords: [
    "homestay Quy Nhơn",
    "homestay Bình Định",
    "homestay Trung Lương",
    "homestay Cát Tiến",
    "homestay gần biển Quy Nhơn",
    "Nhà Của Ba Homestay",
    "homestay view biển Bình Định",
    "du lịch Cát Tiến Quy Nhơn",
    "homestay chữa lành Quy Nhơn",
    "chỗ ở Trung Lương Phù Cát"
  ],
  authors: [{ name: "Nhà Của Ba Homestay" }],
  creator: "Nhà Của Ba Homestay",
  publisher: "Nhà Của Ba Homestay",
  metadataBase: new URL("https://nhacuabahomestay.vn"), // Đổi thành domain thật sau này
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Nhà Của Ba Homestay | Homestay Sát Biển Trung Lương Cát Tiến",
    description: "Nghỉ dưỡng giữa thiên nhiên yên bình, không gian chữa lành sát biển Trung Lương, Cát Tiến, Phù Cát, Bình Định.",
    url: "https://nhacuabahomestay.vn",
    siteName: "Nhà Của Ba Homestay",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "Nhà Của Ba Homestay - Bình minh biển Trung Lương",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nhà Của Ba Homestay | Homestay Sát Biển Trung Lương Cát Tiến",
    description: "Nghỉ dưỡng giữa thiên nhiên yên bình, không gian chữa lành sát biển Trung Lương, Cát Tiến, Phù Cát, Bình Định.",
    images: ["https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&h=630&q=80"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster richColors position="top-right" closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
