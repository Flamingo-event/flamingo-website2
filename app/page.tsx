"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";

const whatsappNumber = "966544035336";

const whatsappLink = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <main dir="rtl">
      <Navbar />

      {/* =========================
          Hero
      ========================= */}
      <section className="hero">
        <div className="hero-text">
          <span>لحظات حلوة تبدأ من هنا</span>

          <h1>فلامنقو</h1>

          <p>تجربة آيس كريم فاخرة تضيف لمناسبتك لمسة مميزة</p>

          <a
            className="hero-booking-btn"
            href={whatsappLink(
              "السلام عليكم، أرغب بالحجز مع فلامنقو والاستفسار عن الباقات المتاحة."
            )}
          >
            <span className="whatsapp-icon">
              <svg
                viewBox="0 0 32 32"
                width="24"
                height="24"
                fill="currentColor"
              >
                <path d="M16 3C8.8 3 3 8.6 3 15.5c0 2.4.7 4.7 2 6.7L3.5 29l6.9-1.8c1.7.9 3.6 1.3 5.6 1.3 7.2 0 13-5.6 13-13S23.2 3 16 3zm0 23.1c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-4.1 1.1 1.1-4-.3-.4c-1-1.6-1.5-3.4-1.5-5.3C5.7 10.6 10.3 6.2 16 6.2s10.3 4.4 10.3 9.8S21.7 26.1 16 26.1zm5.6-7.3c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-1.7-.8-2.8-1.4-3.9-3.1-.3-.5.3-.5.9-1.7.1-.2.1-.4 0-.6-.1-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.5.8.6-.1 1.9-.8 2.1-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.5-.4z" />
              </svg>
            </span>

            <span className="booking-text">
              <strong>احجز لمناسبتك الآن</strong>
              <small>للتواصل أكثر على الواتس</small>
            </span>
          </a>
        </div>

        <div className="hero-image">
          <img
            src="/flamingo-table.jpeg"
            alt="Flamingo Ice Cream"
          />
        </div>
      </section>

      {/* =========================
          Why Flamingo
      ========================= */}
      <section className="why-flamingo">
        <h2>ليش فلامنقو؟</h2>

        <div className="features">
          <div>
            <span>✨</span>
            <h3>تجربة فاخرة</h3>
            <p>تفاصيل أنيقة تضيف لمناسبتك لمسة مختلفة.</p>
          </div>

          <div>
            <span>🍦</span>
            <h3>آيس كريم مميز</h3>
            <p>نكهات وتقديم يليق بمناسباتكم.</p>
          </div>

          <div>
            <img
              src="/flamingo1.png"
              alt="Flamingo"
              width={80}
              height={80}
            />
            <h3>مناسبتك أجمل</h3>
            <p>نجهز الطاولة ونرتبها بما يناسب مناسبتك.</p>
          </div>
        </div>
      </section>

      {/* =========================
          Packages
      ========================= */}
      <section id="packages" className="packages">
        <h2>باقات فلامنقو</h2>
        <p>اختر التجربة المناسبة لمناسبتك</p>

        <div className="package-cards">

          {/* Classic */}
          <div className="package-card">
            <h3>الباقة الكلاسيكية</h3>
            <p>تجربة أنيقة ومثالية للمناسبات الصغيرة.</p>

            <div className="package-guests">
              15 – 20 شخص
            </div>

            <ul>
              <li>3 لتر آيس كريم</li>
              <li>بسكويت</li>
              <li>كاسات آيس كريم</li>
              <li>تزيين الطاولة</li>
            </ul>

            <strong>750 ريال</strong>

            <a
              href={whatsappLink(
                "السلام عليكم، أرغب بحجز الباقة الكلاسيكية من فلامنقو."
              )}
              className="package-booking-btn"
            >
              احجز الآن
            </a>
          </div>

          {/* Featured */}
          <div className="package-card featured">
            <span className="popular">
              الأكثر طلبًا
            </span>

            <h3>الباقة المميزة</h3>
            <p>توازن مثالي بين الجودة والتنوع.</p>

            <div className="package-guests">
              25 – 35 شخص
            </div>

            <ul>
              <li>4 لتر آيس كريم</li>
              <li>بسكويت</li>
              <li>كاسات آيس كريم</li>
              <li>تزيين الطاولة</li>
            </ul>

            <strong>850 ريال</strong>

            <a
              href={whatsappLink(
                "السلام عليكم، أرغب بحجز الباقة المميزة من فلامنقو."
              )}
              className="package-booking-btn"
            >
              احجز الآن
            </a>
          </div>

          {/* Premium */}
          <div className="package-card">
            <h3>الباقة الفاخرة</h3>
            <p>تجربة فاخرة تناسب المناسبات الكبيرة.</p>

            <div className="package-guests">
              40 – 65 شخص
            </div>

            <ul>
              <li>5 لتر آيس كريم</li>
              <li>بسكويت</li>
              <li>كاسات آيس كريم</li>
              <li>تزيين الطاولة</li>
              <li>خدمة تقديم من فريقنا</li>
            </ul>

            <strong>950 ريال</strong>

            <a
              href={whatsappLink(
                "السلام عليكم، أرغب بحجز الباقة الفاخرة من فلامنقو."
              )}
              className="package-booking-btn"
            >
              احجز الآن
            </a>
          </div>

        </div>

        <div className="delivery-note">
          <strong>
            توصيل وتركيب الطاولة في موقع مناسبتك
          </strong>

          <p>
            الأسعار تشمل ضريبة القيمة المضافة
          </p>
        </div>
      </section>

      {/* =========================
          Gallery
      ========================= */}
      <section id="gallery" className="gallery">
        <h2>لمسات فلامنقو</h2>

        <div className="gallery-grid">

          <button
            type="button"
            className="gallery-image-button"
            onClick={() => setSelectedImage("/1.jpeg")}
            aria-label="تكبير الصورة الأولى"
          >
            <img
              src="/1.jpeg"
              alt="طاولة Flamingo للآيس كريم"
            />
          </button>

          <button
            type="button"
            className="gallery-image-button"
            onClick={() => setSelectedImage("/2.jpeg")}
            aria-label="تكبير الصورة الثانية"
          >
            <img
              src="/2.jpeg"
              alt="طاولة Flamingo للآيس كريم"
            />
          </button>

          <button
            type="button"
            className="gallery-image-button"
            onClick={() => setSelectedImage("/3.jpeg")}
            aria-label="تكبير الصورة الثالثة"
          >
            <img
              src="/3.jpeg"
              alt="طاولة Flamingo للآيس كريم"
            />
          </button>

        </div>
      </section>

      {/* =========================
          Image Lightbox
      ========================= */}
      {selectedImage && (
        <div
          className="image-lightbox"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="عرض الصورة"
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="إغلاق الصورة"
          >
            ×
          </button>

          <img
            src={selectedImage}
            alt="صورة مكبرة لطاولة Flamingo"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}