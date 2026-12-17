import { SectionLabel } from "./About";
import Carousel from "./Carousel";
import Icon from "./Icon";

const scope = [
  { title: "Sektor Mesin", icon: "engine" as const, text: "Peralatan lengkap untuk mendukung pemeriksaan dan pengerjaan sektor mesin." },
  { title: "Sektor Kaki-Kaki", icon: "tool" as const, text: "Dukungan peralatan untuk pemeriksaan dan perbaikan komponen kaki-kaki." },
  { title: "Sektor Bodywork", icon: "car" as const, text: "Area dan peralatan kerja untuk penanganan perbaikan bagian bodi kendaraan." },
];

export default function Facilities() {
  return (
    <section id="fasilitas" className="section bg-[#F5F5F5]">
      <div className="container-main">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <SectionLabel>Fasilitas Bengkel</SectionLabel>
          <h2 className="section-title">Peralatan lengkap untuk mendukung <span>pengerjaan menyeluruh.</span></h2>
          <p className="mt-4 text-sm leading-7 text-[#777]">Fasilitas disiapkan untuk mendukung pekerjaan mesin, kaki-kaki, dan bodywork tanpa mengarang rincian peralatan yang belum dikonfirmasi.</p>
        </div>
        <Carousel label="Fasilitas bengkel" itemClass="basis-[88%] sm:basis-1/2 md:basis-1/3">
          {scope.map((item) => (
            <article key={item.title} className="rounded-[22px] border border-black/5 bg-white p-7 shadow-[0_16px_40px_rgba(0,0,0,.05)]">
              <span className="grid size-12 place-items-center rounded-2xl bg-[#FFF0EA] text-[#FF6B35]"><Icon name={item.icon} size={24} /></span>
              <h3 className="mt-6 font-heading text-lg font-bold">{item.title}</h3>
              <p className="mt-3 text-[13px] leading-6 text-[#777]">{item.text}</p>
              {/* TODO: Ganti dengan foto fasilitas asli Trust Auto Care n Service. */}
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
