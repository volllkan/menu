import { MapPin, Phone, Camera, Globe, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-brand-brown)] text-[var(--color-brand-cream)] pt-16 pb-8 border-t-4 border-[var(--color-brand-red)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 text-center md:text-left">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-serif text-3xl font-bold mb-4 text-white">
              Anadolu Sofrası
            </h3>
            <p className="font-sans text-[var(--color-brand-cream)]/80 mb-6 max-w-sm">
              Gelenekten sofranıza uzanan eşsiz Türk mutfağı lezzetleri.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-brand-red)] transition-colors">
                <Camera size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-brand-red)] transition-colors">
                <Globe size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-brand-red)] transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-serif text-xl font-bold mb-6 text-white border-b-2 border-[var(--color-brand-red)] pb-2 inline-block">
              İletişim
            </h4>
            <div className="space-y-4 font-sans text-[var(--color-brand-cream)]/90">
              <div className="flex items-start gap-3 justify-center md:justify-start">
                <MapPin className="text-[var(--color-brand-red)] shrink-0 mt-1" size={20} />
                <p>
                  Lezzet Mah. Gurme Sok. No:42
                  <br />
                  Kadıköy / İstanbul
                </p>
              </div>
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <Phone className="text-[var(--color-brand-red)] shrink-0" size={20} />
                <p>+90 (216) 123 45 67</p>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-serif text-xl font-bold mb-6 text-white border-b-2 border-[var(--color-brand-red)] pb-2 inline-block">
              Çalışma Saatleri
            </h4>
            <ul className="space-y-2 font-sans text-[var(--color-brand-cream)]/90">
              <li className="flex justify-between w-full max-w-[200px]">
                <span>Pzt - Cum:</span>
                <span>11:00 - 23:00</span>
              </li>
              <li className="flex justify-between w-full max-w-[200px]">
                <span>Cmt - Paz:</span>
                <span>10:00 - 00:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mt-8 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-sm text-[var(--color-brand-cream)]/60">
            &copy; {new Date().getFullYear()} Anadolu Sofrası. Tüm hakları saklıdır.
          </p>
          <p className="font-sans text-sm text-[var(--color-brand-cream)]/60">
            Made with ❤️ using Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
