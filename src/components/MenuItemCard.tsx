"use client";

import { motion } from "framer-motion";
import type { MenuItem } from "@/data/menu";

export default function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-gray-100"
    >
      {item.imageUrl ? (
        <div
          className="h-48 w-full bg-cover bg-center"
          style={{ backgroundImage: `url('${item.imageUrl}')` }}
        />
      ) : (
        <div className="h-48 w-full bg-[var(--color-brand-cream)] flex items-center justify-center border-b border-gray-100">
          <span className="font-serif text-2xl text-[var(--color-brand-brown)] opacity-30">
            Anadolu Sofrası
          </span>
        </div>
      )}

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2 gap-4">
          <h3 className="font-serif text-2xl font-bold text-[var(--color-brand-brown)]">
            {item.name}
          </h3>
          <span className="font-sans text-xl font-bold text-[var(--color-brand-red)] whitespace-nowrap">
            {item.price} ₺
          </span>
        </div>
        <p className="font-sans text-gray-600 leading-relaxed mt-2 flex-grow">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}
