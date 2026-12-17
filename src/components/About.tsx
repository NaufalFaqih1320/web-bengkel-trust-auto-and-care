import { useState } from "react";
import { missions } from "../data/businessData";
import Icon from "./Icon";
import { imageUrls } from "../data/imageUrls";

export default function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="tentang" className="section bg-white">
      <div className="container-main">
        <div className="grid items-center gap-10 lg:grid-cols-[.95fr_1.05fr] lg:gap-14">
          <div className="relative min-h-[340px] overflow-hidden rounded-[28px] bg-[#F5F5F5] sm:min-h-[440px]">
            {/* TODO: Ganti dengan foto aktivitas mekanik asli Trust Auto Care n Service. */}
            <img src={imageUrls.about} alt="Ilustrasi mekanik sedang memeriksa kendaraan" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div>
            <SectionLabel>Sejak 2008</SectionLabel>
            <h2 className="section-title">Berawal dari hobi, tumbuh dengan <span>kepercayaan.</span></h2>
            <p className="mt-5 text-sm leading-7 text-[#666]">Trust Auto Care n Service berdiri pada tahun 2008, diawali dari hobi dan fokus pada jasa servis kendaraan. Pada tahun 2012, bengkel mulai menyediakan penjualan sparepart sebagai penunjang layanan dan beroperasi secara penuh.</p>
            <p className="mt-4 text-sm leading-7 text-[#666]">Dengan peralatan yang lengkap, kami melayani perbaikan mulai dari sektor mesin, kaki-kaki, hingga bodywork.</p>
            <button type="button" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded} aria-controls="about-vision-mission" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#FF6B35] transition hover:gap-3">
              {expanded ? "Tutup visi & misi" : "Baca selengkapnya"}
              <Icon name={expanded ? "chevronLeft" : "arrow"} size={15} />
            </button>
          </div>
        </div>

        {expanded && (
          <div id="about-vision-mission" className="mx-auto mt-12 max-w-3xl border-t border-black/10 pt-10 text-center">
            <div className="mb-7">
              <SectionLabel>Tujuan dan Komitmen</SectionLabel>
              <h3 className="font-heading text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">Visi &amp; Misi <span className="text-[#FF6B35]">Trust Auto</span></h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-black/10 bg-[#FAFAFA] px-6 py-6 text-left sm:col-span-2">
                <div className="mb-3 flex items-center gap-2 text-[#FF6B35]"><Icon name="shield" /><span className="font-heading text-sm font-bold">Visi Kami</span></div>
                <p className="text-sm leading-7 text-[#555]">Menjadi bengkel mobil terpercaya pilihan utama pelanggan melalui layanan yang jujur, profesional, dan berkualitas.</p>
              </div>
              {missions.map((mission, index) => (
                <div key={mission} className="flex gap-3 rounded-xl border border-black/10 bg-[#FAFAFA] p-4 text-left text-[13px] leading-6 text-[#555]">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#FFF0EA] text-[10px] font-bold text-[#FF6B35]">{String(index + 1).padStart(2, "0")}</span>
                  <p>{mission}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function SectionLabel({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <div className={`mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] ${dark ? "text-[#FF865B]" : "text-[#FF6B35]"}`}>{children}</div>;
}
