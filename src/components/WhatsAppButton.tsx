import { MessageCircle } from 'lucide-react';
import { useSpaData } from '@/hooks/useSpaData';
import { buildWhatsAppUrl } from '@/lib/constants';
import { trackEvent } from '@/lib/analytics';

export function WhatsAppButton() {
  const { settings } = useSpaData();
  const url = buildWhatsAppUrl(settings);

  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('whatsapp_click', { location: 'floating_button' })}
      aria-label="Chat with RealSparsh Spa on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 bg-[#211B19] text-white border border-[#B18A59]/60 pl-4 pr-4 py-3 rounded-full shadow-[0_12px_32px_rgba(33,27,25,0.35)] hover:bg-[#B18A59] hover:border-[#B18A59] transition-all duration-300"
    >
      <MessageCircle className="w-5 h-5 text-[#C9A676] group-hover:text-white transition-colors" />
      <span className="hidden sm:inline font-display text-[10.5px] uppercase tracking-[0.2em]">
        WhatsApp Concierge
      </span>
    </a>
  );
}
