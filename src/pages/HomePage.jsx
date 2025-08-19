import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

function HomePage() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-secondary text-white py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-extrabold leading-tight mb-6"
          >
            Maju Bersama Bisnis Saya
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl mb-8 max-w-3xl mx-auto"
          >
            Kami menyediakan solusi inovatif dan terpercaya untuk membantu bisnis Anda tumbuh dan berkembang di era digital.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link
              to="/services"
              className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 shadow-lg"
            >
              Lihat Layanan Kami
            </Link>
          </motion.div>
        </div>
        {/* Background shapes for visual appeal */}
        <div className="absolute inset-0 z-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path fill="currentColor" d="M0,160L48,176C96,192,192,224,288,208C384,192,480,128,576,117.3C672,107,768,155,864,170.7C960,187,1056,171,1152,149.3C1248,128,1344,107,1392,96L1440,85.3L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
          </svg>
        </div>
      </section>

      {/* About Us Snippet */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">Siapa Kami?</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
            Bisnis Saya adalah mitra terpercaya Anda dalam menghadapi tantangan bisnis modern. Dengan pengalaman bertahun-tahun, kami berdedikasi untuk memberikan solusi yang efektif dan inovatif.
          </p>
          <Link
            to="/about"
            className="bg-primary hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full text-lg transition-all duration-300"
          >
            Pelajari Lebih Lanjut
          </Link>
        </div>
      </section>

      {/* Key Features/Benefits */}
      <section className="py-16 md:py-24 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12">Mengapa Memilih Kami?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Check size={48} className="text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Solusi Inovatif</h3>
              <p className="text-gray-600">Kami selalu mencari cara baru dan kreatif untuk memecahkan masalah bisnis Anda.</p>
            </motion.div>
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Check size={48} className="text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Tim Berpengalaman</h3>
              <p className="text-gray-600">Didukung oleh para ahli di bidangnya, siap membantu Anda mencapai tujuan.</p>
            </motion.div>
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Check size={48} className="text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Dukungan Penuh</h3>
              <p className="text-gray-600">Kami menyediakan dukungan berkelanjutan untuk memastikan kesuksesan Anda.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-primary py-16 md:py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Siap Memulai?</h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Jangan ragu untuk menghubungi kami untuk konsultasi gratis dan temukan bagaimana kami dapat membantu bisnis Anda.
          </p>
          <Link
            to="/contact"
            className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 shadow-lg"
          >
            Hubungi Kami Sekarang
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage