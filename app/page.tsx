import React from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/sections/hero"
import { AboutSection } from "@/components/sections/about"
import { AmenitiesSection } from "@/components/sections/amenities"
import { GallerySection } from "@/components/sections/gallery"
import { RoomsSection } from "@/components/sections/rooms"
import { ReviewsSection } from "@/components/sections/reviews"
import { FaqSection } from "@/components/sections/faq"
import { MapSection } from "@/components/sections/map"
import { ContactSection } from "@/components/sections/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  // Dynamic LocalBusiness/Hotel JSON-LD Schema
  const hotelSchema = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "@id": "https://nhacuabahomestay.vn/#hotel",
    "name": "Nhà Của Ba Homestay",
    "description": "Trải nghiệm không gian nghỉ dưỡng chữa lành sát biển Trung Lương, Cát Tiến, Phù Cát, Bình Định. Nhà Của Ba Homestay mang lại sự yên bình, view biển tuyệt đẹp, tiệc nướng BBQ và ngắm bình minh trọn vẹn.",
    "url": "https://nhacuabahomestay.vn",
    "telephone": "0988227267",
    "priceRange": "650000VND - 1200000VND",
    "image": [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80"
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Biển Trung Lương, Cát Tiến",
      "addressLocality": "Phù Cát",
      "addressRegion": "Bình Định",
      "addressCountry": "VN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 13.9392288,
      "longitude": 109.288226
    },
    "starRating": {
      "@type": "Rating",
      "ratingValue": "5"
    },
    "amenityFeature": [
      {
        "@type": "LocationFeatureSpecification",
        "name": "View biển trực diện",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Bếp nướng BBQ ngoài trời",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Wifi miễn phí tốc độ cao",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Điều hòa nhiệt độ",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Bãi đậu xe ô tô an toàn",
        "value": true
      }
    ]
  }

  // BreadcrumbList JSON-LD Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Trang chủ",
        "item": "https://nhacuabahomestay.vn"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Homestay Cát Tiến Bình Định",
        "item": "https://nhacuabahomestay.vn/#gioi-thieu"
      }
    ]
  }

  return (
    <>
      {/* Structural data injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Main Page Layout */}
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <AmenitiesSection />
        <GallerySection />
        <RoomsSection />
        <ReviewsSection />
        <FaqSection />
        <MapSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
