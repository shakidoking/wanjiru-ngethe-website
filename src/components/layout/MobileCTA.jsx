import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa'
import { contact } from '../../data/contact'

export default function MobileCTA() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-navy border-t border-white/10 flex">
      
        href={`tel:${contact.phonePrimaryTel}`}
        className="flex-1 flex items-center justify-center gap-2 py-3.5 text-white text-sm font-semibold border-r border-white/10"
      <a>
        <FaPhoneAlt size={14} /> Call Now
      </a>
      
        href={`https://wa.me/${contact.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-gold text-navy text-sm font-semibold"
      <a>
        <FaWhatsapp size={16} /> WhatsApp
      </a>
    </div>
  )
}