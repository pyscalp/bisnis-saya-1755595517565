// src/pages/GalleryPage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { Image } from 'lucide-react'

function GalleryPage() {
  const galleryItems = [
    { id: 1, src: '/images/gallery_office.svg', alt: 'Kantor Modern', category: 'Kantor' },
    { id: 2, src: '/images/gallery_meeting.svg', alt: 'Rapat Tim', category: 'Tim' },
    { id: 3, src: '/images/gallery_product_launch.svg', alt: 'Peluncuran Produk', category: 'Produk' },
    { id: 4, src: '/images/gallery_innovation.svg', alt: 'Inovasi', category: 'Inovasi' },
    { id: 5, src: '/images/gallery_collaboration.svg', alt: 'Kolaborasi', category: 'Tim' },
    { id: 6, src: '/images/gallery_success.svg', alt: 'Kesuksesan', category: 'Umum' },
  ]

  return (
    <div className="bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12"
        >
          Galeri Kami
        </motion.h1>

        <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-16">
          Lihat sekilas tentang lingkungan kerja kami, tim, dan momen-momen penting yang mencerminkan nilai-nilai dan dedikasi kami.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="relative w-full h-64 overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Image size={48} className="text-white" />
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.alt}</h3>
                <p className="text-sm text-gray-500">{item.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default GalleryPage