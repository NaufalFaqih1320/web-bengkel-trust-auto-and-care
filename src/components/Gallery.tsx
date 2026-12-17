import { useState } from "react";
import { galleryItems } from "../data/galleryData";
import { SectionLabel } from "./About";
import Icon from "./Icon";

export default function Gallery() {
  const [active, setActive] = useState(0);
  const change = (direction: number) => setActive((current) => (current + direction + galleryItems.length) % galleryItems.length);

  return (
    <section id="galeri" className="section bg-[#F5F5F5]">
      <div className="container-main">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <SectionLabel>Galeri Pengerjaan</SectionLabel>
          <h2 className="section-title">Dokumentasi kerja yang <span>transparan.</span></h2>
          <p className="mt-4 text-sm text-[#777]">Komitmen kami dalam memberikan pelayanan terbaik untuk menjaga performa dan kondisi kendaraan Anda.</p>
        </div>
        <div className="relative overflow-hidden rounded-[28px] bg-[#111]">
          <img src={galleryItems[active].image} alt={`Ilustrasi ${galleryItems[active].title}`} className="h-[330px] w-full object-cover sm:h-[520px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white sm:inset-x-8 sm:bottom-7">
            <div><h3 className="mt-1 font-heading text-lg font-bold sm:text-2xl">{galleryItems[active].title}</h3></div>
            <div className="flex gap-2">
              <button onClick={() => change(-1)} className="gallery-button" aria-label="Gambar sebelumnya"><Icon name="chevronLeft" /></button>
              <button onClick={() => change(1)} className="gallery-button" aria-label="Gambar berikutnya"><Icon name="chevronRight" /></button>
            </div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-5 gap-2 sm:gap-4">
          {galleryItems.map((item, index) => (
            <button key={item.title} onClick={() => setActive(index)} className={`overflow-hidden rounded-xl border-2 transition ${active === index ? "border-[#FF6B35]" : "border-transparent opacity-65 hover:opacity-100"}`} aria-label={`Tampilkan ${item.title}`}>
              <img src={item.image} alt="" className="h-16 w-full object-cover sm:h-24" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
