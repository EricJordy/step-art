const WHATSAPP_URL = "https://wa.me/593991591044?text=Hola%20StepArt%2C%20quiero%20personalizar%20mis%20zapatillas";

export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <span className="absolute inset-0 rounded-full animate-pulse-ring" style={{ backgroundColor: "var(--color-whatsapp)" }} />
      <span
        className="relative flex h-16 w-16 items-center justify-center rounded-full text-white shadow-glow transition-transform hover:scale-110"
        style={{ backgroundColor: "var(--color-whatsapp)" }}
      >
        <svg viewBox="0 0 32 32" className="h-8 w-8 fill-current" aria-hidden="true">
          <path d="M19.11 17.36c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.2 5.07 4.48.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM16.04 27.5h-.01a11.43 11.43 0 01-5.83-1.6l-.42-.25-4.34 1.14 1.16-4.23-.27-.43A11.45 11.45 0 014.6 16.04C4.6 9.74 9.74 4.6 16.05 4.6c3.05 0 5.93 1.19 8.08 3.35a11.36 11.36 0 013.34 8.1c0 6.3-5.14 11.45-11.43 11.45zm9.73-21.17A13.5 13.5 0 0016.04 2.5C8.6 2.5 2.55 8.55 2.55 16a13.4 13.4 0 001.8 6.76L2.5 29.5l6.92-1.81a13.49 13.49 0 006.62 1.69h.01c7.44 0 13.49-6.05 13.49-13.5 0-3.6-1.4-6.99-3.77-9.55z"/>
        </svg>
      </span>
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-foreground px-3 py-1.5 text-sm text-background opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
        Escríbenos
      </span>
    </a>
  );
}
