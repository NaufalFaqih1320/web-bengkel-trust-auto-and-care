import { imageUrls } from "../data/imageUrls";
import Icon from "./Icon";

export default function Hero() {
  return (
    <section id="beranda" className="relative flex min-h-[760px] items-center overflow-hidden bg-[#111111] pt-[76px] text-white">
      {/* TODO: Ganti dengan foto bengkel asli Trust Auto Care n Service saat tersedia. */}
      <img src={imageUrls.hero} alt="Ilustrasi aktivitas perawatan mobil di bengkel" className="absolute inset-0 h-full w-full object-cover object-[66%_center]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,.97)_0%,rgba(10,10,10,.84)_46%,rgba(10,10,10,.28)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#111111] to-transparent" />

      <div className="relative mx-auto w-full max-w-[1240px] px-5 py-24 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#FF6B35]/40 bg-[#FF6B35]/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF8A5F]">
            <span className="size-1.5 rounded-full bg-[#FF6B35]" /> Bengkel Mobil di Jepon, Blora
          </div>
          <h1 className="font-heading text-[42px] font-bold leading-[1.08] tracking-[-0.035em] sm:text-6xl lg:text-[72px]">
            Solusi Perawatan dan Perbaikan Mobil <span className="text-[#FF6B35]">Terpercaya</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
            Trust Auto Care n Service hadir memberikan layanan perawatan dan perbaikan mobil yang jujur, profesional, dan berkualitas.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#informasi-bengkel" className="btn-primary"><Icon name="map" size={18} /> Informasi Bengkel</a>
            <a href="#layanan" className="btn-outline">Lihat Layanan <Icon name="arrow" size={18} /></a>
          </div>
          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-6 text-xs text-white/60">
            {["Sejak 2008", "Estimasi transparan", "Semua mobil pribadi"].map((item) => (
              <span key={item} className="flex items-center gap-2"><Icon name="check" size={16} className="text-[#FF6B35]" />{item}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 right-8 hidden items-center gap-3 border-l border-[#FF6B35] pl-4 text-[10px] uppercase tracking-[0.2em] text-white/50 lg:flex">Scroll untuk jelajahi <span className="h-px w-10 bg-white/30" /></div>
    </section>
  );
}
