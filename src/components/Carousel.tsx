import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Icon from "./Icon";

type CarouselProps = {
  children: ReactNode[];
  /** Tailwind basis classes yang menentukan jumlah kartu per layar, mis. "basis-[88%] sm:basis-1/2 lg:basis-1/3". */
  itemClass: string;
  label: string;
  dark?: boolean;
};

export default function Carousel({ children, itemClass, label, dark = false }: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(0);

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const total = maxScroll <= 4 ? 1 : Math.ceil(el.scrollWidth / el.clientWidth - 0.05);
    setPages(total);
    setPage(total <= 1 ? 0 : Math.round((el.scrollLeft / maxScroll) * (total - 1)));
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure, children.length]);

  function scrollToPage(target: number) {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: pages <= 1 ? 0 : (target / (pages - 1)) * maxScroll, behavior: "smooth" });
  }

  function step(direction: 1 | -1) {
    const next = page + direction;
    scrollToPage(next < 0 ? pages - 1 : next >= pages ? 0 : next);
  }

  const buttonClass = dark
    ? "border-white/20 bg-white/5 text-white hover:border-[#FF6B35] hover:bg-[#FF6B35]"
    : "border-black/10 bg-white text-[#222] hover:border-[#FF6B35] hover:bg-[#FF6B35] hover:text-white";

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={trackRef}
        onScroll={measure}
        tabIndex={0}
        className="-mx-2.5 -my-6 flex snap-x snap-mandatory overflow-x-auto scroll-smooth py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children.map((child, index) => (
          <div key={index} className={`shrink-0 snap-start px-2.5 [&>*]:h-full ${itemClass}`}>
            {child}
          </div>
        ))}
      </div>

      {pages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button onClick={() => step(-1)} className={`grid size-11 place-items-center rounded-full border transition ${buttonClass}`} aria-label="Geser ke sebelumnya">
            <Icon name="chevronLeft" />
          </button>
          <div className="flex items-center gap-2">
            {Array.from({ length: pages }, (_, index) => (
              <button
                key={index}
                onClick={() => scrollToPage(index)}
                aria-label={`Ke slide ${index + 1}`}
                aria-current={index === page}
                className={`h-2 rounded-full transition-all ${index === page ? "w-7 bg-[#FF6B35]" : dark ? "w-2 bg-white/25 hover:bg-white/50" : "w-2 bg-black/20 hover:bg-black/40"}`}
              />
            ))}
          </div>
          <button onClick={() => step(1)} className={`grid size-11 place-items-center rounded-full border transition ${buttonClass}`} aria-label="Geser ke berikutnya">
            <Icon name="chevronRight" />
          </button>
        </div>
      )}
    </div>
  );
}
