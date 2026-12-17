import { useEffect, useState } from "react";
import Icon from "./Icon";
import { imageUrls } from "../data/imageUrls";

const links = [
  ["Beranda", "beranda"],
  ["Tentang Kami", "tentang"],
  ["Layanan", "layanan"],
  ["Fasilitas", "fasilitas"],
  ["Tim Teknisi", "tim"],
  ["Galeri", "galeri"],
];

/** Mengembalikan id section yang sedang berada di area atas layar. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    function update() {
      const marker = window.scrollY + 120;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= marker) current = id;
      }
      // Di dasar halaman, section terakhir dianggap aktif walaupun puncaknya tidak pernah mencapai marker.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = ids[ids.length - 1];
      setActive(current);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids]);

  return [active, setActive] as const;
}

const sectionIds = links.map(([, id]) => id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useActiveSection(sectionIds);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#111111]/95 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 lg:px-8">
        {/* TODO: Ganti wordmark ini dengan file logo resmi Trust Auto Care n Service. */}
        <a
            href="#beranda"
            onClick={() => setActive("beranda")}
            className="flex items-center"
            aria-label="Trust Auto Care n Service"
          >
            <img
              src={imageUrls.logo}
              alt="Trust Auto Care n Service"
              className="h-12 w-auto object-contain"
            />
        </a>

        <nav className="ml-auto hidden items-center gap-6 xl:flex" aria-label="Navigasi utama">
          {links.map(([label, id]) => {
            const isActive = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setActive(id)}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-2 text-[12px] font-medium transition hover:text-[#FF6B35] ${isActive ? "text-[#FF6B35]" : "text-white/75"}`}
              >
                {label}
                <span className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-[#FF6B35] transition-transform duration-300 ${isActive ? "scale-x-100" : "scale-x-0"}`} />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={() => setOpen(!open)} className="grid size-10 place-items-center rounded-xl border border-white/15 xl:hidden" aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open}>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-[#111111] px-5 py-5 xl:hidden" aria-label="Navigasi seluler">
          <div className="mx-auto flex max-w-[1240px] flex-col">
            {links.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => { setActive(id); setOpen(false); }}
                aria-current={active === id ? "location" : undefined}
                className={`border-b border-white/8 py-3 text-sm transition ${active === id ? "font-semibold text-[#FF6B35]" : "text-white/80"}`}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
