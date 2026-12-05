import { assetUrl, RESTAURANT_CONFIG } from '../config/restaurant';

interface HeroProps {
  onGoToMenu: () => void;
  onGoToOffers: () => void;
}

export function Hero({ onGoToMenu, onGoToOffers }: HeroProps) {
  return (
    <section
      aria-label="واجهة لقمة برجر"
      className="night-brick-wall relative overflow-hidden text-white border-b border-[#3A2218]"
    >
      {/* Subtle warm pendant lamps & light smoke restricted strictly to hero cover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex justify-between max-w-6xl mx-auto px-2 sm:px-8 opacity-85"
      >
        <img
          src={assetUrl('assets/loqma/lamp_left.jpg')}
          alt=""
          referrerPolicy="no-referrer"
          className="w-20 sm:w-28 h-20 sm:h-28 object-contain mix-blend-lighten select-none"
        />
        <img
          src={assetUrl('assets/loqma/lamp_left.jpg')}
          alt=""
          referrerPolicy="no-referrer"
          className="w-20 sm:w-28 h-20 sm:h-28 object-contain mix-blend-lighten -scale-x-100 select-none"
        />
      </div>

      {/* Subtle smoke wisp gradient only on hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.06),transparent_48%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-3 pb-5 sm:pt-5 sm:pb-10 lg:py-10">
        {/* Original cropped brand logo preserving both Arabic & English */}
        <div className="flex justify-center mb-2 sm:mb-4">
          <div className="relative w-48 sm:w-64 md:w-72">
            <img
              src={assetUrl('assets/loqma/logo.jpg')}
              alt={`${RESTAURANT_CONFIG.nameAr} | ${RESTAURANT_CONFIG.nameEn}`}
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain rounded-2xl [mask-image:radial-gradient(ellipse_92%_90%_at_50%_50%,black_72%,transparent_100%)]"
            />
          </div>
        </div>

        {/* Desktop: RTL col-1 Right = headline + 2 CTAs; col-2 Left = large burger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-10">
          {/* Text & CTAs (Right on desktop RTL) */}
          <div className="lg:col-span-6 text-center lg:text-right space-y-2.5 sm:space-y-4">
            <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-[1.18] [text-wrap:balance]">
              نفسك في لقمة إيه؟
            </h1>
            <p className="text-sm sm:text-base text-[#E7DEC8] max-w-xl mx-auto lg:mx-0 leading-relaxed">
              برجر لحم صافي، تشكن كرسبي، سندوتشات وباستا — اطلب طلبك وجهّز رسالتك في ثواني.
            </p>
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                type="button"
                onClick={onGoToMenu}
                className="bg-[#C81E1E] hover:bg-[#DC2626] active:scale-[0.98] text-white font-bold text-sm sm:text-base px-5 sm:px-7 min-h-[44px] sm:min-h-[48px] rounded-xl shadow-lg shadow-red-950/50 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                شوف المنيو
              </button>
              <button
                type="button"
                onClick={onGoToOffers}
                className="bg-[#F59E0B]/15 hover:bg-[#F59E0B]/25 border border-[#F59E0B]/60 text-[#FCD34D] font-bold text-sm sm:text-base px-4 sm:px-6 min-h-[44px] sm:min-h-[48px] rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                عروض لقمة
              </button>
            </div>
          </div>

          {/* Side-lit burger showcase (Left on desktop RTL, compact visible frame on mobile) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[300px] sm:max-w-md lg:max-w-lg rounded-2xl overflow-hidden bg-[#1D0B07] shadow-[0_20px_50px_rgba(0,0,0,0.65)] ring-1 ring-[#F59E0B]/25">
              <img
                src={assetUrl('assets/loqma/hero_burger.jpg')}
                alt="برجر لقمة بالجبنة السايحة واللحم المشوي"
                referrerPolicy="no-referrer"
                className="w-full h-36 sm:h-56 lg:h-64 object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120907]/60 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
