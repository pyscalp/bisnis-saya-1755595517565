// src/pages/ContactPage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import { useForm } from 'react-hook-form'

function ContactPage() {
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = (data) => {
    console.log(data)
    alert('Pesan Anda telah terkirim! (Ini adalah simulasi, tidak ada pengiriman data aktual.)')
  }

  return (
    <div className="bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12"
        >
          Hubungi Kami
        </motion.h1>

        <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-16">
          Kami siap membantu Anda! Jangan ragu untuk menghubungi kami melalui formulir di bawah ini atau informasi kontak yang tersedia.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Informasi Kontak</h2>
            <ul className="space-y-6 text-lg text-gray-700">
              <li className="flex items-start">
                <Mail size={28} className="text-accent mr-4 flex-shrink-0" />
                <div>
                  <span className="font-semibold">Email:</span>
                  <p><a href="mailto:info@bisnissaya.com" className="hover:text-primary transition-colors duration-300">info@bisnissaya.com</a></p>
                </div>
              </li>
              <li className="flex items-start">
                <Phone size={28} className="text-accent mr-4 flex-shrink-0" />
                <div>
                  <span className="font-semibold">Telepon:</span>
                  <p><a href="tel:+628123456789" className="hover:text-primary transition-colors duration-300">+62 812 3456 789</a></p>
                </div>
              </li>
              <li className="flex items-start">
                <MapPin size={28} className="text-accent mr-4 flex-shrink-0" />
                <div>
                  <span className="font-semibold">Alamat:</span>
                  <p>Jl. Contoh No. 123, Kel. Bisnis Maju, Kec. Jaya Selalu, Kota Anda, 12345</p>
                </div>
              </li>
              <li className="flex items-start">
                <Clock size={28} className="text-accent mr-4 flex-shrink-0" />
                <div>
                  <span className="font-semibold">Jam Operasional:</span>
                  <p>Senin - Jumat: 09:00 - 17:00 WIB</p>
                  <p>Sabtu - Minggu: Tutup</p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Kirim Pesan kepada Kami</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  id="name"
                  {...register('name', { required: 'Nama lengkap wajib diisi' })}
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Nama Anda"
                />
                {errors.name && <p className="text-red-500 text-xs italic mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  {...register('email', {
                    required: 'Email wajib diisi',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                      message: 'Alamat email tidak valid'
                    }
                  })}
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="email@contoh.com"
                />
                {errors.email && <p className="text-red-500 text-xs italic mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <label htmlFor="subject" className="block text-gray-700 text-sm font-bold mb-2">Subjek</label>
                <input
                  type="text"
                  id="subject"
                  {...register('subject', { required: 'Subjek wajib diisi' })}
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Subjek pesan Anda"
                />
                {errors.subject && <p className="text-red-500 text-xs italic mt-1">{errors.subject.message}</p>}
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-700 text-sm font-bold mb-2">Pesan Anda</label>
                <textarea
                  id="message"
                  rows="6"
                  {...register('message', { required: 'Pesan wajib diisi' })}
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Tulis pesan Anda di sini..."
                ></textarea>
                {errors.message && <p className="text-red-500 text-xs italic mt-1">{errors.message.message}</p>}
              </div>
              <button
                type="submit"
                className="bg-primary hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full text-lg transition-all duration-300 w-full"
              >
                Kirim Pesan
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage