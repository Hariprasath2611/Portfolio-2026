import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="pt-8 pb-[calc(env(safe-area-inset-bottom,0px)+2rem)] bg-[#12110F] text-[#F4F1EA] border-t-2 border-[#12110F]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
        {/* Left: Brand */}
        <div className="flex items-center gap-2.5 min-h-[44px]">
          <div className="bg-[#F4F1EA] px-2 py-1 rounded-full border border-[#F4F1EA]/20 flex items-center justify-center shrink-0">
            <picture>
              <source type="image/webp" srcSet="/logo-mark.webp" />
              <img
                src="/logo-mark.png"
                alt="DHP logo"
                width={51}
                height={28}
                className="h-6 sm:h-7 w-auto object-contain"
              />
            </picture>
          </div>
          <span className="font-display font-bold text-sm text-white tracking-tight">
            D. Hari Prasath
          </span>
        </div>

        {/* Center info */}
        <div className="text-slate-400 text-center py-1">
          Full Stack Developer · Chennai, India · 2026
        </div>

        {/* Right: Back to top */}
        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 text-white hover:text-[#FFD84D] transition-colors cursor-pointer font-bold min-h-[44px] px-3 py-2 rounded-lg"
          data-cursor="pointer"
          aria-label="Scroll back to top"
        >
          <span>Back to top</span>
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
