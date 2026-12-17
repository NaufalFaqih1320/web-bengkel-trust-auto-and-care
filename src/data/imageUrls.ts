const STORAGE_BASE =
    "https://ojptusqappjdrdwainha.supabase.co/storage/v1/object/public/trust-auto-images";

export const imageUrls = {
    logo: `${STORAGE_BASE}/logo/logo-trust-auto.png`,
    chatbotLogo: `${STORAGE_BASE}/logo/logo-chatbot.png`,

    hero: `${STORAGE_BASE}/hero/hero-workshop.png`,
    about: `${STORAGE_BASE}/about/about.jpeg`,
    technician: `${STORAGE_BASE}/technicians/teknisi.jpg`,

    services: {
        service1: `${STORAGE_BASE}/services/service-1.jpg`,
        service2: `${STORAGE_BASE}/services/service-2.jpg`,
        service3: `${STORAGE_BASE}/services/service-3.jpg`,
        service4: `${STORAGE_BASE}/services/service-4.jpeg`,
        service5: `${STORAGE_BASE}/services/service-5.jpeg`,
    },

    gallery: {
        gallery1: `${STORAGE_BASE}/galery/galeri-1.png`,
        gallery3: `${STORAGE_BASE}/galery/galeri-3.webp`,
        gallery4: `${STORAGE_BASE}/galery/galeri-4.jpg`,
        gallery5: `${STORAGE_BASE}/galery/galeri-5.jpeg`,
    },
};
