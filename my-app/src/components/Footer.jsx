import React from 'react'

export default function Footer() {
  return (
    <footer className="mt-16 border-t" data-aos="fade-up" data-aos-offset="120">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
         
          <span className="font-['Oswald'] text-lg tracking-wide">Wahba</span>
        </div>
        <div className="text-sm text-gray-500 text-center md:text-right">
          © {new Date().getFullYear()} Wahba StreetWear. All rights reserved.
        </div>
      </div>
    </footer>
  )
}


