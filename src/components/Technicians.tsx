
import { SectionLabel } from "./About";
import Carousel from "./Carousel";
import Icon from "./Icon";
import { imageUrls } from "../data/imageUrls";

const technicians = [
  {
    id: 1,
    name: "Ruju",
    position: "Teknisi Body Repair & Painting",
    description: "Menangani perbaikan bodi kendaraan, mulai dari body work, body repair, hingga pengecatan untuk mengembalikan tampilan kendaraan agar kembali rapi dan optimal.",
    image: imageUrls.technician,
  },
  {
    id: 2,
    name: "Mustofa",
    position: "Teknisi Mesin & Kelistrikan",
    description: "Berfokus pada pemeriksaan dan perbaikan sistem EFI, mesin, serta kelistrikan kendaraan untuk memastikan performa dan fungsi kendaraan tetap optimal.",
    image: imageUrls.technician,
  },
  {
    id: 3,
    name: "Rizky Maulana",
    position: "Teknisi Kaki-Kaki & Helper",
    description: "Menangani pemeriksaan dan perawatan komponen kaki-kaki kendaraan serta membantu proses pengerjaan servis dan perbaikan kendaraan.",
    image: imageUrls.technician,
  },
];

export default function Technicians() {
  return (
    <section id="tim" className="section bg-white">
      <div className="container-main">
        <div className="mb-12 max-w-2xl">
          <SectionLabel>Tim Teknisi</SectionLabel>
          <h2 className="section-title">
            Kendaraan Anda ditangani oleh{" "}
            <span>tim yang kompeten.</span>
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#777]">
            Didukung oleh tim teknisi yang kompeten dan siap memberikan
            pelayanan terbaik untuk kendaraan Anda.
          </p>
        </div>

        <Carousel
          label="Tim teknisi"
          itemClass="basis-[80%] sm:basis-1/2 lg:basis-1/3"
        >
          {technicians.map((technician) => (
            <article
              key={technician.id}
              className="overflow-hidden rounded-[22px] border border-black/8 bg-[#FAFAFA]"
            >
              <div className="h-60 overflow-hidden">
                <img
                  src={technician.image}
                  alt={technician.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-5">
                <p className="font-heading text-base font-bold text-[#444]">
                  {technician.name}
                </p>
                <p className="mt-1 text-xs font-medium text-[#FF6B35]">
                  {technician.position}
                </p>
                <p className="mt-3 text-xs leading-6 text-[#777]">
                  {technician.description}
                </p>
              </div>
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  );
}