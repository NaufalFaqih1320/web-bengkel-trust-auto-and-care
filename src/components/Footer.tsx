import { business } from "../data/businessData";
import Icon from "./Icon";
import { imageUrls } from "../data/imageUrls";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0D0D0E] py-14 text-white">
      <div className="container-main grid gap-10 md:grid-cols-[1.2fr_.6fr_1fr]">
        <div>
          <a href="#beranda" className="inline-flex items-center">
            <img
              src={imageUrls.logo}
              alt="Trust Auto Care n Service"
              className="h-14 w-auto object-contain"
            />
          </a>
          <p className="mt-5 max-w-sm text-xs leading-6 text-white/50">Layanan perawatan dan perbaikan mobil yang jujur, profesional, dan berkualitas di Jepon, Blora.</p>
        </div>
        <div>
          <h3 className="font-heading text-sm font-bold">Navigasi</h3>
          <div className="mt-4 flex flex-col gap-3 text-xs text-white/50">{[["Tentang Kami", "tentang"], ["Layanan", "layanan"], ["Informasi Bengkel", "informasi-bengkel"], ["Galeri", "galeri"]].map(([label, id]) => <a key={id} href={`#${id}`} className="hover:text-[#FF6B35]">{label}</a>)}</div>
        </div>
        <div>
          <h3 className="font-heading text-sm font-bold">Temukan Kami</h3>
          <p className="mt-4 text-xs leading-6 text-white/50">{business.address}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-xs"><a href={business.whatsappUrl} target="_blank" rel="noreferrer" className="text-[#FF7B49]">{business.whatsappDisplay}</a><a href={business.mapsUrl} target="_blank" rel="noreferrer" className="text-white/70">Google Maps ↗</a></div>
        </div>
      </div>
      <div className="container-main mt-12 border-t border-white/10 pt-6 text-[10px] text-white/35">© {new Date().getFullYear()} Trust Auto Care And Service. Seluruh hak dilindungi.</div>
    </footer>
  );
}
