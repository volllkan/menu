"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1590556409324-aa1d726e5c3c?auto=format&fit=crop&q=80&w=1000')",
                }}
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-[var(--color-brand-cream)] p-8 rounded-full shadow-xl hidden md:block">
              <span className="font-serif text-3xl font-bold text-[var(--color-brand-red)]">
                20 Yıllık
              </span>
              <br />
              <span className="font-sans text-gray-600">Lezzet Geleneği</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[var(--color-brand-brown)] mb-6">
              Bizim Hikayemiz
            </h2>
            <div className="h-1 w-20 bg-[var(--color-brand-red)] mb-8 rounded-full" />
            
            <p className="font-sans text-lg text-gray-600 mb-6 leading-relaxed">
              Anadolu'nun bereketli topraklarından sofranıza uzanan lezzet yolculuğumuz,
              en taze malzemeleri geleneksel tariflerle buluşturma tutkusuyla başladı.
            </p>
            <p className="font-sans text-lg text-gray-600 mb-8 leading-relaxed">
              Usta ellerde şekillenen her bir yemeğimizde, Türk kültürünün misafirperverliğini
              ve sıcaklığını hissetmeniz için özenle çalışıyoruz. Günlük taze malzemeler ve
              katkısız ürünlerle hazırladığımız menümüz, geçmişin mirasını geleceğe taşıyor.
            </p>

            <div className="flex gap-4">
              <div className="bg-[var(--color-brand-cream)] px-6 py-4 rounded-xl border border-[var(--color-brand-brown)]/10 text-center">
                <span className="block font-serif text-2xl font-bold text-[var(--color-brand-brown)]">Taze</span>
                <span className="font-sans text-sm text-gray-500">Malzemeler</span>
              </div>
              <div className="bg-[var(--color-brand-cream)] px-6 py-4 rounded-xl border border-[var(--color-brand-brown)]/10 text-center">
                <span className="block font-serif text-2xl font-bold text-[var(--color-brand-brown)]">Doğal</span>
                <span className="font-sans text-sm text-gray-500">Lezzetler</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
