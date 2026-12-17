import { business, serviceProcedure } from "../data/businessData";
import Icon from "./Icon";
import { SectionLabel } from "./About";

export default function WorkshopInfo() {
  return (
    <section id="informasi-bengkel" className="section bg-[#111111] text-white">
      <div className="container-main">
        <div className="mb-10 max-w-2xl">
          <SectionLabel dark>Informasi Bengkel</SectionLabel>
          <h2 className="section-title text-white">Informasi dan <span>prosedur pelayanan.</span></h2>
          <p className="mt-4 text-sm leading-7 text-white/55">Informasi lokasi dan alur pelayanan Trust Auto Care And Service.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
          <div className="rounded-[24px] border border-white/10 bg-[#1A1A1D] p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#FF6B35]/15 text-[#FF8A5F]"><Icon name="map" size={21} /></span>
              <div><h3 className="font-heading text-base font-bold">{business.name}</h3><p className="mt-2 text-xs leading-6 text-white/60">{business.address}</p><p className="mt-2 text-xs leading-6 text-[#FF8A5F]">Patokan: {business.landmark}</p></div>
            </div>
            <div className="my-6 border-t border-white/10" />
            <div className="flex items-center gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#FF6B35]/15 text-[#FF8A5F]"><Icon name="whatsapp" size={21} /></span>
              <div><h3 className="font-heading text-sm font-bold">WhatsApp</h3><a href={business.whatsappUrl} target="_blank" rel="noreferrer" className="mt-1 block text-xs text-white/60 transition hover:text-[#FF8A5F]">{business.whatsappDisplay}</a></div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={business.whatsappUrl} target="_blank" rel="noreferrer" className="btn-primary"><Icon name="whatsapp" size={16} /> Chat WhatsApp</a>
              <a href={business.mapsUrl} target="_blank" rel="noreferrer" className="btn-outline">Lihat Lokasi <Icon name="arrow" size={16} /></a>
            </div>
          </div>
          <div className="rounded-[24px] border border-[#FF6B35]/30 bg-gradient-to-br from-[#FF7543] to-[#D94E22] p-6 sm:p-8">
            <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl border border-white/30 bg-white/10"><Icon name="tool" size={19} /></span><div><h3 className="font-heading text-base font-bold">Prosedur Pelayanan</h3><p className="mt-1 text-xs text-white/75">Alur layanan di Trust Auto.</p></div></div>
            <ol className="mt-6 space-y-4">
              {serviceProcedure.map((item, index) => <li key={item} className="flex gap-3 text-xs leading-6 text-white/90"><span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white/15 font-heading text-[10px] font-bold">{index + 1}</span><span>{item}</span></li>)}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
