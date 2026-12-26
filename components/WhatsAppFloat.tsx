
export default function WhatsAppFloat() {
    const phone = "5493517738174";
    const message = encodeURIComponent(
      "¡Hola! 👋 Me comunico con KN Drinks. Quisiera consultar por sus productos."
    );
  
    return (
      <a
        href={`https://wa.me/${phone}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar a KN Drinks por WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          fill="currentColor"
          className="h-8 w-8"
        >
          <path d="M16.02 3C8.85 3 3.02 8.82 3.02 15.98c0 2.29.6 4.53 1.73 6.5L3 29l6.7-1.72a13 13 0 0 0 6.32 1.62h.01c7.16 0 12.99-5.83 12.99-12.99A12.92 12.92 0 0 0 16.02 3Zm0 23.72h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.24-3.98 1.02 1.06-3.88-.26-.4a10.75 10.75 0 0 1-1.66-5.74c0-5.94 4.84-10.78 10.78-10.78 2.88 0 5.59 1.12 7.62 3.16a10.72 10.72 0 0 1 3.15 7.62c0 5.94-4.84 10.78-10.8 10.78Zm5.92-8.08c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.51-.16-.72.16-.21.32-.82 1.05-1 1.27-.19.21-.37.24-.69.08-.32-.16-1.36-.5-2.59-1.59-.96-.85-1.6-1.9-1.79-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.74-.98-2.38-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.55.08-.84.4-.29.32-1.1 1.08-1.1 2.64s1.13 3.07 1.29 3.28c.16.21 2.22 3.39 5.38 4.75.75.32 1.34.52 1.8.66.76.24 1.45.2 2 .12.61-.09 1.9-.78 2.17-1.53.27-.76.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37Z" />
        </svg>
      </a>
    );
  }
  