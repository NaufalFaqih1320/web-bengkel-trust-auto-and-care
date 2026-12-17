import { business } from "../data/businessData";

export type ReservationForm = {
  name: string;
  phone: string;
  car: string;
  service: string;
  date: string; // format YYYY-MM-DD dari input type="date"
  notes: string;
};

export function formatReservationDate(isoDate: string) {
  const date = new Date(`${isoDate}T00:00:00`);
  return date.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

export function createWhatsAppReservationUrl(data: ReservationForm) {
  const message = [
    "Halo Trust Auto Care n Service, saya ingin melakukan reservasi servis.",
    "",
    `Nama: ${data.name}`,
    `Nomor WhatsApp: ${data.phone}`,
    `Mobil: ${data.car}`,
    `Layanan: ${data.service}`,
    `Tanggal kedatangan: ${formatReservationDate(data.date)}`,
    `Gejala / keluhan: ${data.notes || "-"}`,
    "",
    "Mohon konfirmasi ketersediaan jadwalnya. Terima kasih.",
  ].join("\n");

  return `${business.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
