import { Clock, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RESTAURANT_CONFIG } from '../config/restaurant';

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#120907] text-[#E7DEC8] border-t border-[#3A2218] pb-24 sm:pb-12"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <h2 className="font-display text-xl font-black text-white">
              {RESTAURANT_CONFIG.nameAr} | {RESTAURANT_CONFIG.nameEn}
            </h2>
            <p className="text-sm text-[#D6CBB8]">
              {RESTAURANT_CONFIG.tagline}
            </p>
          </div>

          <div className="space-y-2.5 text-sm">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-1" aria-hidden="true" />
              <span>{RESTAURANT_CONFIG.address}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#F59E0B] shrink-0 mt-1" aria-hidden="true" />
              <span>
                {RESTAURANT_CONFIG.workingHours ?? RESTAURANT_CONFIG.workingHoursNote}
              </span>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
              <span>
                رقم واتساب بالمنيو: {RESTAURANT_CONFIG.whatsappDisplay}{' '}
                {!RESTAURANT_CONFIG.whatsappOrdersConfirmed && '(بانتظار تأكيد طلبات الأونلاين)'}
              </span>
            </div>
            <div className="text-xs text-[#D6CBB8] space-y-1 pr-6">
              <div>
                اتصال: {RESTAURANT_CONFIG.secondaryPhone.display}
                {RESTAURANT_CONFIG.secondaryPhone.needsConfirmation && ' (قيد المراجعة)'}
              </div>
              <div>للشكاوى: {RESTAURANT_CONFIG.complaintsPhone.display}</div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#A8A29E]">
          <span>© {new Date().getFullYear()} {RESTAURANT_CONFIG.nameAr}</span>
          <Link
            to="/review"
            className="text-[#FCD34D] hover:underline"
          >
            قائمة مراجعة البيانات والأسعار لصاحب المطعم
          </Link>
        </div>
      </div>
    </footer>
  );
}
