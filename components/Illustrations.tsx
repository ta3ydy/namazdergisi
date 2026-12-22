import React from 'react';
import type { BenefitItem, PrayerTimeInfo } from '@/lib/magazineData';

/** Large colorful mosque & crescent illustration for the Page 1 cover */
export function HeroMosqueScene({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 300"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Hilal, yıldız, güneş ışıkları ve renkli cami silueti çizimi"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="420" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>
        <linearGradient id="domeGrad" x1="150" y1="100" x2="270" y2="205" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
        <linearGradient id="groundGrad" x1="0" y1="245" x2="420" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>

      {/* Sky backdrop */}
      <rect width="420" height="300" rx="28" fill="url(#skyGrad)" />

      {/* Decorative sun arc / sky halo */}
      <circle cx="330" cy="84" r="56" fill="#FDE68A" fillOpacity="0.45" />
      <circle cx="330" cy="84" r="34" fill="#FBBF24" />

      {/* Gentle crescent moon on the left side */}
      <path
        d="M84 52C66 52 52 66 52 84C52 102 66 116 84 116C94 116 103 111 109 103C104 106 98 107 92 107C76 107 63 94 63 78C63 67 70 57 80 53C81 52 83 52 84 52Z"
        fill="#FFFBEB"
      />
      {/* Four-point sparkle stars */}
      <path d="M126 64L129 73L138 76L129 79L126 88L123 79L114 76L123 73L126 64Z" fill="#FEF08A" />
      <path d="M168 42L170 48L176 50L170 52L168 58L166 52L160 50L166 48L168 42Z" fill="#FFFFFF" fillOpacity="0.9" />
      <path d="M254 54L256 60L262 62L256 64L254 70L252 64L246 62L252 60L254 54Z" fill="#FEF08A" />

      {/* Soft clouds */}
      <g fill="#FFFFFF" fillOpacity="0.88">
        <rect x="44" y="138" width="66" height="22" rx="11" />
        <circle cx="64" cy="138" r="14" />
        <circle cx="84" cy="134" r="16" />

        <rect x="292" y="132" width="76" height="22" rx="11" />
        <circle cx="316" cy="132" r="14" />
        <circle cx="338" cy="128" r="17" />
      </g>

      {/* Rolling mint hills */}
      <path d="M0 246C84 224 150 232 210 242C280 254 345 224 420 240V300H0V246Z" fill="#6EE7B7" />
      <path d="M0 262C95 244 185 264 265 256C335 249 385 252 420 260V300H0V262Z" fill="url(#groundGrad)" />

      {/* Left Minaret */}
      <g>
        <rect x="86" y="114" width="22" height="142" rx="4" fill="#FFFDF7" />
        <rect x="81" y="148" width="32" height="8" rx="4" fill="#F59E0B" />
        <rect x="83" y="156" width="28" height="4" rx="2" fill="#0F766E" />
        <path d="M86 116L97 82L108 116H86Z" fill="#0D9488" />
        <line x1="97" y1="82" x2="97" y2="70" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="97" cy="68" r="3.5" fill="#F59E0B" />
        <rect x="94" y="176" width="6" height="14" rx="3" fill="#38BDF8" />
        <rect x="94" y="210" width="6" height="14" rx="3" fill="#38BDF8" />
      </g>

      {/* Right Minaret */}
      <g>
        <rect x="312" y="114" width="22" height="142" rx="4" fill="#FFFDF7" />
        <rect x="307" y="148" width="32" height="8" rx="4" fill="#F59E0B" />
        <rect x="309" y="156" width="28" height="4" rx="2" fill="#0F766E" />
        <path d="M312 116L323 82L334 116H312Z" fill="#0D9488" />
        <line x1="323" y1="82" x2="323" y2="70" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="323" cy="68" r="3.5" fill="#F59E0B" />
        <rect x="320" y="176" width="6" height="14" rx="3" fill="#38BDF8" />
        <rect x="320" y="210" width="6" height="14" rx="3" fill="#38BDF8" />
      </g>

      {/* Side Domes */}
      <path d="M116 206C116 184 134 166 156 166C178 166 196 184 196 206H116Z" fill="#0D9488" />
      <path d="M224 206C224 184 242 166 264 166C286 166 304 184 304 206H224Z" fill="#0D9488" />

      {/* Main Dome */}
      <path d="M142 186C142 138 172 106 210 106C248 106 278 138 278 186H142Z" fill="url(#domeGrad)" />
      {/* Dome crescent finial */}
      <line x1="210" y1="106" x2="210" y2="86" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M210 71C204 71 200 75 200 81C200 86 204 90 210 90C213 90 216 88 218 85C216 86 214 87 212 87C207 87 204 83 204 79C204 76 206 73 210 72V71Z"
        fill="#F59E0B"
      />
      {/* Subtle dome highlight */}
      <path
        d="M168 170C172 140 186 122 206 116"
        stroke="#5EEAD4"
        strokeWidth="4"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />

      {/* Mosque Main Body */}
      <rect x="122" y="186" width="176" height="72" rx="6" fill="#FFFDF7" />
      <rect x="116" y="184" width="188" height="10" rx="5" fill="#F59E0B" />

      {/* Arched Doorway */}
      <path d="M190 258V224C190 212 199 204 210 204C221 204 230 212 230 224V258H190Z" fill="#FB7185" />
      <path d="M196 258V226C196 217 202 211 210 211C218 211 224 217 224 226V258H196Z" fill="#F43F5E" />
      <circle cx="218" cy="236" r="2.2" fill="#FDE68A" />

      {/* Arched Windows */}
      <g fill="#38BDF8">
        <path d="M140 236V220C140 213 145 208 151 208C157 208 162 213 162 220V236H140Z" />
        <path d="M258 236V220C258 213 263 208 269 208C275 208 280 213 280 220V236H258Z" />
      </g>
      <g stroke="#FFFDF7" strokeWidth="1.5">
        <line x1="151" y1="208" x2="151" y2="236" />
        <line x1="140" y1="224" x2="162" y2="224" />
        <line x1="269" y1="208" x2="269" y2="236" />
        <line x1="258" y1="224" x2="280" y2="224" />
      </g>

      {/* Cozy pathway */}
      <path d="M192 258L164 300H256L228 258H192Z" fill="#FEF3C7" />
      {/* Tiny stylized cypress trees */}
      <ellipse cx="64" cy="242" rx="12" ry="22" fill="#059669" />
      <rect x="62" y="258" width="4" height="10" fill="#92400E" />
      <ellipse cx="358" cy="242" rx="12" ry="22" fill="#059669" />
      <rect x="356" y="258" width="4" height="10" fill="#92400E" />
    </svg>
  );
}

/** Sun/Moon cycle mini-illustrations for the 5 daily prayer times */
export function PrayerTimeIllustration({
  id,
  className = 'w-12 h-12',
}: {
  id: PrayerTimeInfo['id'];
  className?: string;
}) {
  switch (id) {
    case 'sabah':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect width="64" height="64" rx="18" fill="#E0F2FE" />
          <path d="M10 44H54" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <path d="M18 44C18 35.163 24.268 28 32 28C39.732 28 46 35.163 46 44" fill="#FBBF24" />
          <path d="M32 14V20M18 22L22 26M46 22L42 26" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <path d="M16 51H48" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" />
        </svg>
      );
    case 'ogle':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect width="64" height="64" rx="18" fill="#FEF3C7" />
          <circle cx="32" cy="32" r="12" fill="#F59E0B" />
          <circle cx="32" cy="32" r="7" fill="#FDE68A" />
          <g stroke="#D97706" strokeWidth="3" strokeLinecap="round">
            <line x1="32" y1="10" x2="32" y2="15" />
            <line x1="32" y1="49" x2="32" y2="54" />
            <line x1="10" y1="32" x2="15" y2="32" />
            <line x1="49" y1="32" x2="54" y2="32" />
            <line x1="17" y1="17" x2="20" y2="20" />
            <line x1="44" y1="44" x2="47" y2="47" />
            <line x1="47" y1="17" x2="44" y2="20" />
            <line x1="20" y1="44" x2="17" y2="47" />
          </g>
        </svg>
      );
    case 'ikindi':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect width="64" height="64" rx="18" fill="#FFEDD5" />
          <circle cx="38" cy="26" r="11" fill="#F97316" />
          <circle cx="38" cy="26" r="6.5" fill="#FDBA74" />
          <rect x="12" y="34" width="32" height="12" rx="6" fill="#FFFFFF" />
          <circle cx="23" cy="33" r="8" fill="#FFFFFF" />
          <circle cx="33" cy="31" r="7" fill="#FFFFFF" />
          <path d="M12 51H52" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.45" />
        </svg>
      );
    case 'aksam':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect width="64" height="64" rx="18" fill="#FFE4E6" />
          <path d="M16 40C16 31.163 23.163 24 32 24C40.837 24 48 31.163 48 40" fill="#FB7185" />
          <path d="M22 40C22 34.477 26.477 30 32 30C37.523 30 42 34.477 42 40" fill="#FBBF24" />
          <path d="M10 40H54" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" />
          <path d="M20 48H44" stroke="#FB7185" strokeWidth="3" strokeLinecap="round" />
          <circle cx="18" cy="18" r="2.2" fill="#F59E0B" />
          <circle cx="48" cy="16" r="1.8" fill="#F43F5E" />
        </svg>
      );
    case 'yatsi':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect width="64" height="64" rx="18" fill="#CCFBF1" />
          <circle cx="32" cy="32" r="20" fill="#0F766E" />
          <path
            d="M36 20C29.373 20 24 25.373 24 32C24 38.627 29.373 44 36 44C39.2 44 42.1 42.7 44.2 40.6C42.8 41.1 41.3 41.4 39.7 41.4C33.4 41.4 28.3 36.3 28.3 30C28.3 25.7 30.7 21.9 34.3 20.1C34.8 20 35.4 20 36 20Z"
            fill="#FEF08A"
          />
          <path d="M43 20L44.2 23.2L47.5 24.4L44.2 25.6L43 28.8L41.8 25.6L38.5 24.4L41.8 23.2L43 20Z" fill="#FFFBEB" />
          <circle cx="23" cy="22" r="1.7" fill="#FFFBEB" />
        </svg>
      );
  }
}

/** Decorative woven prayer rug mini-SVG illustration */
export function PrayerRugIllustration({ className = 'w-16 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 104" className={className} fill="none" aria-hidden="true">
      {/* Fringes */}
      <g stroke="#F59E0B" strokeWidth="2" strokeLinecap="round">
        <line x1="16" y1="6" x2="16" y2="12" />
        <line x1="26" y1="6" x2="26" y2="12" />
        <line x1="36" y1="6" x2="36" y2="12" />
        <line x1="46" y1="6" x2="46" y2="12" />
        <line x1="56" y1="6" x2="56" y2="12" />
        <line x1="66" y1="6" x2="66" y2="12" />
        <line x1="16" y1="92" x2="16" y2="98" />
        <line x1="26" y1="92" x2="26" y2="98" />
        <line x1="36" y1="92" x2="36" y2="98" />
        <line x1="46" y1="92" x2="46" y2="98" />
        <line x1="56" y1="92" x2="56" y2="98" />
        <line x1="66" y1="92" x2="66" y2="98" />
      </g>
      <rect x="10" y="12" width="60" height="80" rx="8" fill="#0D9488" />
      <rect x="15" y="17" width="50" height="70" rx="5" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
      <path d="M22 80V44C22 33 30 24 40 24C50 24 58 33 58 44V80H22Z" fill="#0F766E" />
      <path d="M27 76V46C27 38 33 31 40 31C47 31 53 38 53 46V76H27Z" fill="#FB7185" />
      <path d="M40 43L46 53L40 63L34 53L40 43Z" fill="#FDE68A" />
      <circle cx="40" cy="53" r="3" fill="#0F766E" />
    </svg>
  );
}

/** Spot illustrations for Page 2's 4 Benefits cards */
export function BenefitIllustration({
  id,
  className = 'w-16 h-16',
}: {
  id: BenefitItem['id'];
  className?: string;
}) {
  switch (id) {
    case 'time':
      return (
        <svg viewBox="0 0 72 72" className={className} fill="none" aria-hidden="true">
          <rect width="72" height="72" rx="22" fill="#BAE6FD" />
          <circle cx="36" cy="36" r="21" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
          <line x1="36" y1="36" x2="36" y2="23" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="36" y1="36" x2="46" y2="41" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="36" cy="36" r="3" fill="#0284C7" />
          <circle cx="36" cy="19" r="1.8" fill="#0284C7" />
          <circle cx="53" cy="36" r="1.8" fill="#0284C7" />
          <circle cx="36" cy="53" r="1.8" fill="#0284C7" />
          <circle cx="19" cy="36" r="1.8" fill="#0284C7" />
        </svg>
      );
    case 'clean':
      return (
        <svg viewBox="0 0 72 72" className={className} fill="none" aria-hidden="true">
          <rect width="72" height="72" rx="22" fill="#99F6E4" />
          <path
            d="M36 14C36 14 20 32 20 43C20 51.837 27.163 59 36 59C44.837 59 52 51.837 52 43C52 32 36 14 36 14Z"
            fill="#0EA5E9"
          />
          <path
            d="M28 43C28 38 31 33 34 29"
            stroke="#E0F2FE"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path d="M52 17L53.8 21.5L58.5 23.2L53.8 24.9L52 29.4L50.2 24.9L45.5 23.2L50.2 21.5L52 17Z" fill="#FEF08A" />
          <circle cx="18" cy="24" r="3" fill="#FFFFFF" />
        </svg>
      );
    case 'peace':
      return (
        <svg viewBox="0 0 72 72" className={className} fill="none" aria-hidden="true">
          <rect width="72" height="72" rx="22" fill="#FDE68A" />
          <path
            d="M36 56C36 56 16 44 16 29.5C16 23.7 20.5 19 26.2 19C30 19 33.4 21 36 24.2C38.6 21 42 19 45.8 19C51.5 19 56 23.7 56 29.5C56 44 36 56 36 56Z"
            fill="#FB7185"
          />
          <path
            d="M25 27C23.5 28.5 23 31 23.5 33"
            stroke="#FFE4E6"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M36 10L37.4 13.5L41 14.8L37.4 16.1L36 19.6L34.6 16.1L31 14.8L34.6 13.5L36 10Z" fill="#FFFFFF" />
        </svg>
      );
    case 'brotherhood':
      return (
        <svg viewBox="0 0 72 72" className={className} fill="none" aria-hidden="true">
          <rect width="72" height="72" rx="22" fill="#FECDD3" />
          <circle cx="24" cy="26" r="8" fill="#0D9488" />
          <path d="M12 52C12 43.7 17.4 37 24 37C30.6 37 36 43.7 36 52H12Z" fill="#14B8A6" />
          <circle cx="48" cy="26" r="8" fill="#F59E0B" />
          <path d="M36 52C36 43.7 41.4 37 48 37C54.6 37 60 43.7 60 52H36Z" fill="#FBBF24" />
          <circle cx="36" cy="23" r="8.5" fill="#0284C7" />
          <path d="M23 54C23 44.6 28.8 37 36 37C43.2 37 49 44.6 49 54H23Z" fill="#38BDF8" />
        </svg>
      );
  }
}

/** Congratulatory badge SVG for completing the sorting game or quiz */
export function TrophyBadgeIllustration({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" className={className} fill="none" aria-hidden="true">
      <circle cx="48" cy="48" r="44" fill="#FEF3C7" />
      <circle cx="48" cy="48" r="36" fill="#FDE68A" stroke="#F59E0B" strokeWidth="3" strokeDasharray="6 5" />
      <path d="M30 28H66V44C66 53.941 57.941 62 48 62C38.059 62 30 53.941 30 44V28Z" fill="#F59E0B" />
      <path d="M30 33H22C22 41 25 46 31 47" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
      <path d="M66 33H74C74 41 71 46 65 47" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
      <rect x="44" y="61" width="8" height="10" fill="#D97706" />
      <rect x="35" y="70" width="26" height="6" rx="3" fill="#0D9488" />
      <path
        d="M48 36L50.5 41.2L56.2 42L52.1 46L53.1 51.7L48 49L42.9 51.7L43.9 46L39.8 42L45.5 41.2L48 36Z"
        fill="#FFFBEB"
      />
    </svg>
  );
}

/** Small geometric magazine emblem used beside the magazine masthead */
export function MagazineEmblem({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="20" fill="#0D9488" />
      <rect x="6" y="6" width="52" height="52" rx="15" stroke="#5EEAD4" strokeWidth="2" strokeOpacity="0.6" />
      <path
        d="M34 15C24.611 15 17 22.611 17 32C17 41.389 24.611 49 34 49C39.2 49 43.9 46.7 47 43C44.8 44 42.3 44.6 39.7 44.6C30.4 44.6 22.9 37.1 22.9 27.8C22.9 21.8 26.1 16.5 30.8 13.6C31.8 14.5 32.9 15 34 15Z"
        fill="#FDE68A"
      />
      <path
        d="M42 21L44 26L49 28L44 30L42 35L40 30L35 28L40 26L42 21Z"
        fill="#FFFBEB"
      />
    </svg>
  );
}
