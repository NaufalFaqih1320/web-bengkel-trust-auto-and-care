import { services } from "../data/servicesData";
import { SectionLabel } from "./About";
import Carousel from "./Carousel";
import Icon from "./Icon";

export default function Services() {
  return (
    <section id="layanan" className="section bg-[#171719] text-white">
      <div className="container-main">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionLabel dark>Layanan Kami</SectionLabel>
            <h2 className="section-title text-white">Perawatan tepat untuk <span>kebutuhan mobil Anda.</span></h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/55">Melayani seluruh merek dan jenis mobil pribadi. Tidak melayani bus, truk, maupun layanan detailing kendaraan.</p>
        </div>
        <Carousel label="Daftar layanan" itemClass="basis-[88%] sm:basis-1/2 lg:basis-1/3" dark>
          {services.map((service, index) => (
            <article key={service.title} className="group flex flex-col overflow-hidden rounded-[22px] border border-white/10 bg-white text-[#222] transition duration-300 hover:-translate-y-1">
              <div className="relative h-48 shrink-0 overflow-hidden bg-[#333]">
                {/* TODO: Ganti dengan foto layanan asli Trust Auto Care n Service. */}
                <img src={service.image} alt={`Ilustrasi ${service.title}`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-4 top-4 grid size-9 place-items-center rounded-full bg-[#FF6B35] font-heading text-xs font-bold text-white">0{index + 1}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-xl font-bold">{service.title}</h3>
                <p className="mt-3 text-[13px] leading-6 text-[#777]">{service.description}</p>
                <a href="#informasi-bengkel" className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-semibold text-[#FF6B35]">Informasi layanan <Icon name="arrow" size={16} /></a>
              </div>
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
