'use client';

import { useCallback } from 'react';
import { Download } from 'lucide-react';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.555 4.118 1.528 5.845L.057 23.5l5.816-1.525A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.65-.49-5.19-1.348l-.371-.22-3.449.904.921-3.364-.242-.387A9.94 9.94 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

interface SocialShareButtonsProps {
  referralUrl: string;
  onDownload?: () => void;
}

export function SocialShareButtons({ referralUrl, onDownload }: SocialShareButtonsProps) {
  const shareText = 'Convide devs para o NLW e concorra a prêmios!';
  const encoded = encodeURIComponent(shareText);

  const shareLinks: Record<string, string> = {
    whatsapp: `https://wa.me/?text=${encoded} ${encodeURIComponent(referralUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(referralUrl)}`,
    x: `https://twitter.com/intent/tweet?text=${encoded}&url=${encodeURIComponent(referralUrl)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralUrl)}`,
  };

  const handleShare = useCallback(
    (network: string) => {
      const url = shareLinks[network];
      if (url) window.open(url, '_blank', 'width=600,height=400,noopener,noreferrer');
    },
    [shareLinks]
  );

  const buttonClass =
    'flex items-center justify-center w-[52px] h-[52px] bg-[#121214] border border-[#323238] rounded-[4px] text-[#c4c4cc] hover:border-[#7c7c8a] hover:text-white transition-colors';

  return (
    <div className="flex items-center justify-between">
      <p className="text-sm text-[#c4c4cc] max-w-[152px] leading-[21px]">
        Compartilhe agora em suas redes sociais
      </p>
      <div className="flex gap-6">
        <button
          onClick={onDownload}
          className={buttonClass}
          aria-label="Download"
          title="Download"
        >
          <Download size={20} />
        </button>
        <button
          onClick={() => handleShare('whatsapp')}
          className={buttonClass}
          aria-label="Compartilhar no WhatsApp"
          title="WhatsApp"
        >
          <WhatsAppIcon />
        </button>
        <button
          onClick={() => handleShare('linkedin')}
          className={buttonClass}
          aria-label="Compartilhar no LinkedIn"
          title="LinkedIn"
        >
          <LinkedInIcon />
        </button>
        <button
          onClick={() => handleShare('x')}
          className={buttonClass}
          aria-label="Compartilhar no X"
          title="X (Twitter)"
        >
          <XIcon />
        </button>
        <button
          onClick={() => handleShare('facebook')}
          className={buttonClass}
          aria-label="Compartilhar no Facebook"
          title="Facebook"
        >
          <FacebookIcon />
        </button>
      </div>
    </div>
  );
}
