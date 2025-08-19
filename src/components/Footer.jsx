import React from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-secondary text-white py-8 mt-auto">
      <div className="container mx-auto px-4 text-center md:text-left">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Bisnis Saya</h3>
            <p className="text-sm">
              Solusi terbaik untuk kebutuhan bisnis Anda. Kami berkomitmen untuk memberikan layanan yang unggul dan inovatif.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Kontak Kami</h3>
            <ul className="space-y-2">
              <li className="flex items-center justify-center md:justify-start">
                <Mail size={20} className="mr-2 text-accent" />
                <a href="mailto:info@bisnissaya.com" className="hover:text-accent transition-colors duration-300">info@bisnissaya.com</a>
              </li>
              <li className="flex items-center justify-center md:justify-start">
                <Phone size={20} className="mr-2 text-accent" />
                <a href="tel:+628123456789" className="hover:text-accent transition-colors duration-300">+62 812 3456 789</a>
              </li>
              <li className="flex items-center justify-center md:justify-start">
                <MapPin size={20} className="mr-2 text-accent" />
                <span>Jl. Contoh No. 123, Kota Anda</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Ikuti Kami</h3>
            <div className="flex justify-center md:justify-start space-x-4">
              {/* Placeholder for social media icons */}
              <a href="#" className="text-white hover:text-accent transition-colors duration-300">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.402 2.865 8.18 6.839 9.504.499.09.679-.217.679-.481 0-.237-.008-.865-.013-1.702-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.618.069-.606.069-.606 1.003.07 1.531 1.032 1.531 1.032.892 1.529 2.341 1.089 2.91.835.09-.647.35-1.089.636-1.338-2.22-.253-4.555-1.113-4.555-4.93 0-1.089.39-1.979 1.029-2.679-.103-.252-.446-1.266.098-2.64c0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.026 2.747-1.026.546 1.373.202 2.388.099 2.64.64.7 1.028 1.59 1.028 2.679 0 3.827-2.339 4.673-4.566 4.92.359.307.678.915.678 1.846 0 1.338-.012 2.419-.012 2.747 0 .268.18.579.688.48C21.137 20.188 24 16.401 24 12.017 24 6.484 19.522 2 14 2h-2z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-white hover:text-accent transition-colors duration-300">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 4.02c-.72.32-1.48.53-2.29.62.8-.48 1.4-1.24 1.69-2.15-.75.45-1.58.78-2.46.96C18.42 2.73 17.34 2 16.1 2c-2.3 0-4.17 1.87-4.17 4.17 0 .33.04.65.12.95C8.7 7.07 5.77 5.4 3.8 2.84c-.36.62-.56 1.34-.56 2.12 0 1.45.74 2.73 1.87 3.48-.69-.02-1.34-.21-1.91-.53v.05c0 2.03 1.44 3.73 3.35 4.1-.35.1-.73.15-1.12.15-.27 0-.53-.02-.79-.08.53 1.66 2.07 2.87 3.89 2.91-1.43 1.12-3.23 1.79-5.19 1.79-.34 0-.68-.02-1.01-.06C3.9 20.29 6.03 21 8.35 21c8.09 0 12.5-6.7 12.5-12.5 0-.19-.01-.38-.01-.57.86-.62 1.6-1.39 2.18-2.27z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-4 text-sm">
          <p>&copy; {new Date().getFullYear()} Bisnis Saya. Hak Cipta Dilindungi.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer