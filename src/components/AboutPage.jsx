// src/pages/AboutPage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { Users, Globe, Star } from 'lucide-react'

function AboutPage() {
  return (
    <div className="bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12"
        >
          Tentang Bisnis Saya
        </motion.h1>

        {/* Company Overview */}
        <section className="bg-white p-8 md:p-12 rounded-lg shadow-lg mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Visi & Misi Kami</h2>
              <p className="text-lg text-gray-600 mb-4">
                <strong>Visi:</strong> Menjadi mitra bisnis terkemuka yang memberdayakan perusahaan untuk mencapai potensi penuh mereka melalui inovasi teknologi dan strategi yang efektif.
              </p>
              <p className="text-lg text-gray-600">
                <strong>Misi:</strong> Menyediakan solusi bisnis yang disesuaikan, didukung oleh tim ahli yang berdedikasi, untuk mendorong pertumbuhan, efisiensi, dan keberlanjutan bagi klien kami.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex justify-center items-center"
            >
              <img src="/images/about_vision.svg" alt="Visi Misi" className="w-full max-w-md h-auto" />
            </motion.div>
          </div>
        </section>

        {/* Our Values */}
        <section className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-10">Nilai-nilai Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Star size={48} className="text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Inovasi</h3>
              <p className="text-gray-600">Kami terus berinovasi untuk memberikan solusi terbaik dan terkini.</p>
            </motion.div>
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Users size={48} className="text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Kolaborasi</h3>
              <p className="text-gray-600">Bekerja sama dengan klien untuk mencapai tujuan bersama.</p>
            </motion.div>
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Globe size={48} className="text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Integritas</h3>
              <p className="text-gray-600">Menjunjung tinggi etika dan transparansi dalam setiap aspek bisnis.</p>
            </motion.div>
          </div>
        </section>

        {/* Our Team (Placeholder) */}
        <section className="bg-primary text-white p-8 md:p-12 rounded-lg shadow-lg text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Tim Kami</h2>
          <p className="text-lg mb-8 max-w-3xl mx-auto">
            Kami bangga memiliki tim yang terdiri dari para profesional berpengalaman dan berdedikasi yang siap membantu Anda.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              className="flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <img src="/images/team_member1.svg" alt="Anggota Tim 1" className="w-32 h-32 rounded-full mb-4 border-4 border-accent" />
              <h4 className="text-xl font-semibold">Budi Santoso</h4>
              <p className="text-sm text-gray-200">CEO & Founder</p>
            </motion.div>
            <motion.div
              className="flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <img src="/images/team_member2.svg" alt="Anggota Tim 2" className="w-32 h-32 rounded-full mb-4 border-4 border-accent" />
              <h4 className="text-xl font-semibold">Siti Aminah</h4>
              <p className="text-sm text-gray-200">Kepala Pemasaran</p>
            </motion.div>
            <motion.div
              className="flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <img src="/images/team_member3.svg" alt="Anggota Tim 3" className="w-32 h-32 rounded-full mb-4 border-4 border-accent" />
              <h4 className="text-xl font-semibold">Joko Susilo</h4>
              <p className="text-sm text-gray-200">Manajer Operasional</p>
            </motion.div>
            <motion.div
              className="flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <img src="/images/team_member4.svg" alt="Anggota Tim 4" className="w-32 h-32 rounded-full mb-4 border-4 border-accent" />
              <h4 className="text-xl font-semibold">Dewi Lestari</h4>
              <p className="text-sm text-gray-200">Kepala Keuangan</p>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default AboutPage