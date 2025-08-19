// src/pages/ServicesPage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { Package, Truck, CreditCard, Users, Building } from 'lucide-react'

function ServicesPage() {
  const services = [
    {
      name: 'Konsultasi Bisnis',
      description: 'Membantu Anda merumuskan strategi bisnis yang efektif untuk pertumbuhan berkelanjutan.',
      icon: <Users size={60} className="text-accent mb-4" />,
      image: '/images/service_consulting.svg'
    },
    {
      name: 'Pengembangan Produk',
      description: 'Dari ide hingga peluncuran, kami mendukung pengembangan produk inovatif Anda.',
      icon: <Package size={60} className="text-accent mb-4" />,
      image: '/images/service_product.svg'
    },
    {
      name: 'Manajemen Rantai Pasok',
      description: 'Optimalkan operasi rantai pasok Anda untuk efisiensi dan pengurangan biaya.',
      icon: <Truck size={60} className="text-accent mb-4" />,
      image: '/images/service_supplychain.svg'
    },
    {
      name: 'Solusi Keuangan',
      description: 'Memberikan saran dan solusi keuangan yang tepat untuk stabilitas bisnis Anda.',
      icon: <CreditCard size={60} className="text-accent mb-4" />,
      image: '/images/service_finance.svg'
    },
    {
      name: 'Pengembangan Organisasi',
      description: 'Membangun struktur dan budaya organisasi yang kuat untuk kinerja optimal.',
      icon: <Building size={60} className="text-accent mb-4" />,
      image: '/images/service_organization.svg'
    },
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
          Layanan Kami
        </motion.h1>

        <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-16">
          Kami menawarkan berbagai layanan komprehensif yang dirancang untuk memenuhi kebutuhan unik bisnis Anda dan mendorong pertumbuhan yang berkelanjutan.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {service.icon}
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{service.name}</h2>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <img src={service.image} alt={service.name} className="w-full max-w-[200px] h-auto rounded-lg" />
            </motion.div>
          ))}
        </div>

        <section className="bg-primary text-white p-8 md:p-12 rounded-lg shadow-lg text-center mt-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Tidak Menemukan yang Anda Cari?</h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Kami juga menyediakan solusi yang disesuaikan. Hubungi kami untuk mendiskusikan kebutuhan spesifik Anda.
          </p>
          <Link
            to="/contact"
            className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 shadow-lg"
          >
            Diskusikan Proyek Anda
          </Link>
        </section>
      </div>
    </div>
  )
}

export default ServicesPage