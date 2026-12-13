import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowLeft,
  Heart,
  Smile,
  RotateCcw,
  MapPin,
  Lock,
  Sparkles,
} from 'lucide-react';
import {
  BIRTHDAY_WISH_PARAGRAPHS,
  CORRECT_PASSCODE,
  FLOWER_STORY_PARAGRAPHS,
  GENERATED_ART,
  LONG_ROMANTIC_LETTER,
  PASSCODE_OPTIONS,
  PhotoSlotKey,
  SPECIAL_REASONS,
} from '../data/memoryBookData';
import { ResilientImage } from './PhotoFrame';
import { PalembangMapSvg } from './PalembangMapSvg';
import { FloatingHearts } from './FloatingHearts';
import { romanticMusic } from '../utils/romanticMusic';

const EASE_BOOK: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface CommonPageProps {
  onNext: () => void;
  slotPhotos: Record<PhotoSlotKey, string>;
  onInspectPhoto: (src: string, caption: string) => void;
}

function BookActionBtn({
  label = 'Next',
  onClick,
  variant = 'rose',
}: {
  label?: string;
  onClick: () => void;
  variant?: 'rose' | 'gold' | 'soft';
}) {
  const styles =
    variant === 'gold'
      ? 'text-[#240913] bg-gradient-to-r from-[#E6C7A2] via-[#F2DAC0] to-[#DFBC94] hover:brightness-105 shadow-[0_10px_28px_-8px_rgba(223,188,148,0.55)]'
      : variant === 'soft'
        ? 'text-[#2A1D1F] bg-[#EFE5DA] hover:bg-[#E7DACE] border border-[#DDD0C3]'
        : 'text-[#FBF6F0] bg-[#9B2847] hover:bg-[#7A1B35] shadow-[0_10px_24px_-10px_rgba(155,40,71,0.55)]';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -1.5, scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      className={`group inline-flex items-center justify-center gap-2 px-6 py-2.5 text-[13px] font-medium tracking-wide rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B2847] ${styles}`}
    >
      <span>{label}</span>
      <ArrowRight
        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
        strokeWidth={1.9}
      />
    </motion.button>
  );
}

/* ============================================================================
 * PAGE 1 — LUXURY VELVET COVER WITH GLOWING FLOATING HEARTS & ROMANTIC MUSIC
 * ========================================================================== */
export function Page1Cover({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative w-full h-full velvet-cover text-[#FBF6F0] flex flex-col items-center justify-between px-7 pt-14 pb-8 overflow-hidden select-none">
      {/* Breathing candlelight bokeh orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.14, 1], opacity: [0.22, 0.34, 0.22] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-[#B23A5B] blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1.08, 0.95, 1.08], opacity: [0.12, 0.22, 0.12] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-[#DFBC94] blur-3xl"
      />

      {/* Glowing floating hearts across the cover */}
      <FloatingHearts mode="cover" lightTone />

      {/* Embossed gold-foil double book border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#DFBC94]/35 rounded-[4px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5.5 border border-[#DFBC94]/18 rounded-[2px]"
      />

      {/* Top ornament */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: EASE_BOOK }}
        className="relative z-20 shrink-0 flex items-center gap-3 text-[10.5px] tracking-[0.26em] uppercase text-[#DFBC94]/90"
      >
        <span className="w-6 h-px bg-[#DFBC94]/50" />
        <span>Keepsake · 20th</span>
        <span className="w-6 h-px bg-[#DFBC94]/50" />
      </motion.div>

      {/* Main Title Lockup with smooth living motion */}
      <div className="relative z-20 flex flex-col items-center text-center my-auto px-2">
        <motion.div
          animate={{ scale: [1, 1.09, 1], y: [0, -3, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-11 h-11 rounded-full border border-[#DFBC94]/45 bg-[#DFBC94]/12 flex items-center justify-center mb-5 shadow-[0_0_24px_rgba(223,188,148,0.22)]"
        >
          <Heart className="w-4.5 h-4.5 text-[#F2C7D2] fill-[#F2C7D2]/85" strokeWidth={1.5} />
        </motion.div>

        <motion.div
          animate={{ y: [0, -3.5, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: EASE_BOOK }}
            className="font-editorial text-[2.6rem] sm:text-[3rem] leading-[1.06] font-normal text-[#FBF6F0] tracking-tight"
          >
            Happy Birthday
            <span className="block italic text-[#EACAA4] text-[3.05rem] sm:text-[3.45rem] mt-1 font-medium">
              Oji Saputra
            </span>
          </motion.h1>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.75, delay: 0.42, ease: EASE_BOOK }}
          className="w-16 h-px bg-gradient-to-r from-transparent via-[#DFBC94]/70 to-transparent my-5"
        />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.52, ease: EASE_BOOK }}
          className="text-[13px] sm:text-[13.5px] leading-relaxed text-[#EEDEE2]/88 max-w-[270px]"
        >
          A little digital memory book built with love. just for u
        </motion.p>
      </div>

      {/* Bottom CTA with soft inviting float */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.65, ease: EASE_BOOK }}
        className="relative z-20 shrink-0 flex flex-col items-center gap-2.5"
      >
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <BookActionBtn label="Buka Hadiah" onClick={onStart} variant="gold" />
        </motion.div>
        <p className="text-[11px] text-[#DFBC94]/72 tracking-wide">
          Ketuk untuk membuka &amp; memutar musik romantis
        </p>
      </motion.div>
    </div>
  );
}

/* ============================================================================
 * PAGE 2 — PASSCODE GATE (151022) — RESETS WHEN LOOPING BACK TO PAGE 1
 * ========================================================================== */
export function Page2Passcode({
  unlocked,
  onUnlock,
  onNext,
}: {
  unlocked: boolean;
  onUnlock: () => void;
  onNext: () => void;
}) {
  const [status, setStatus] = useState<'pick' | 'wrong' | 'correct'>(
    unlocked ? 'correct' : 'pick'
  );
  const [selectedCode, setSelectedCode] = useState<string | null>(
    unlocked ? CORRECT_PASSCODE : null
  );

  // Ensure passcode UI resets cleanly whenever unlocked resets to false
  useEffect(() => {
    if (!unlocked) {
      setStatus('pick');
      setSelectedCode(null);
    }
  }, [unlocked]);

  const handleChoose = (code: string) => {
    setSelectedCode(code);
    if (code === CORRECT_PASSCODE) {
      onUnlock();
      setStatus('correct');
    } else {
      romanticMusic.playChime('gentle-wrong');
      setStatus('wrong');
    }
  };

  return (
    <div className="relative w-full h-full scrapbook-paper flex flex-col items-center justify-between px-6 pt-14 pb-8 overflow-hidden">
      {/* Whisper-soft floating hearts inside the page */}
      <FloatingHearts mode="subtle" lightTone={false} />

      {/* Delicate envelope V-flap hairline motif at top */}
      <svg
        viewBox="0 0 400 90"
        className="pointer-events-none absolute top-0 inset-x-0 w-full h-20 opacity-45"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 0 L200 76 L400 0" fill="none" stroke="#CFAEB6" strokeWidth="1.2" />
      </svg>

      {/* Header */}
      <div className="relative z-20 shrink-0 text-center mt-1">
        <motion.div
          animate={{ y: [0, -4, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-10 h-10 mx-auto rounded-full bg-[#F6E4E9] text-[#9B2847] flex items-center justify-center mb-3 shadow-xs"
        >
          <Lock className="w-4 h-4" strokeWidth={1.7} />
        </motion.div>
        <p className="text-[10.5px] tracking-[0.22em] uppercase text-[#9B2847] font-medium">
          Kunci Rahasia Kita
        </p>
        <h2 className="font-editorial text-[1.95rem] sm:text-[2.15rem] leading-[1.12] font-medium text-[#2A1D1F] mt-1.5 max-w-[300px] mx-auto">
          Pilih kata kunci untuk membuka hadiah
        </h2>
      </div>

      {/* Center Interactive Area */}
      <div className="relative z-20 w-full max-w-[340px] my-auto">
        <AnimatePresence mode="wait">
          {status === 'pick' && (
            <motion.div
              key="pick"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE_BOOK }}
              className="grid grid-cols-2 gap-3"
            >
              {PASSCODE_OPTIONS.map((code, i) => (
                <motion.button
                  key={code}
                  type="button"
                  animate={{ y: [0, i % 2 === 0 ? -2.5 : 2.5, 0] }}
                  transition={{
                    duration: 3.6 + (i % 3) * 0.6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleChoose(code)}
                  className="group relative py-4 px-3 bg-[#FFFDFB] border border-[#E5D4D8] hover:border-[#9B2847] rounded-xl shadow-[0_6px_18px_-12px_rgba(42,29,31,0.2)] transition-colors cursor-pointer"
                >
                  <span className="block font-editorial text-[1.7rem] tracking-[0.14em] tabular-nums text-[#2A1D1F] group-hover:text-[#9B2847] transition-colors">
                    {code}
                  </span>
                  <span className="block w-6 h-[1.5px] bg-[#E5D4D8] group-hover:bg-[#9B2847]/60 mx-auto mt-1.5 transition-colors" />
                </motion.button>
              ))}
            </motion.div>
          )}

          {status === 'wrong' && (
            <motion.div
              key="wrong"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1, x: [0, -7, 7, -4, 4, 0] }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.42, ease: EASE_BOOK }}
              className="bg-[#FFFDFB] border border-[#E4CFD4] rounded-2xl p-7 text-center shadow-[0_14px_32px_-16px_rgba(42,29,31,0.22)]"
            >
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#9B2847] tabular-nums">
                {selectedCode}
              </p>
              <h3 className="font-editorial text-[2rem] text-[#2A1D1F] mt-1 font-medium">
                Kata kunci salah
              </h3>
              <p className="text-[13px] text-[#6E595C] mt-2 mb-6 leading-relaxed">
                Belum tepat sayang, coba ingat lagi tanggal spesial kita ya.
              </p>
              <button
                type="button"
                onClick={() => setStatus('pick')}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-[13px] font-medium text-[#2A1D1F] bg-[#F3E8E2] hover:bg-[#E9DBD3] rounded-full transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.9} />
                <span>Back</span>
              </button>
            </motion.div>
          )}

          {status === 'correct' && (
            <motion.div
              key="correct"
              initial={{ opacity: 0, scale: 0.93, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.45, ease: EASE_BOOK }}
              className="bg-[#FFFDFB] border border-[#E3C6CE] rounded-2xl p-7 text-center shadow-[0_16px_36px_-16px_rgba(155,40,71,0.25)]"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1], rotate: [-4, 4, -4] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="w-13 h-13 mx-auto mb-3 rounded-full bg-[#F8E5EA] text-[#9B2847] flex items-center justify-center"
              >
                <Smile className="w-7 h-7" strokeWidth={1.6} />
              </motion.div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#9B2847] tabular-nums">
                15 · 10 · 22
              </p>
              <h3 className="font-editorial text-[2.2rem] text-[#2A1D1F] mt-0.5 font-medium">
                Yey berhasil 😊
              </h3>
              <p className="text-[13px] text-[#6E595C] mt-1.5 mb-6 leading-relaxed">
                Hadiah kecil ini sekarang sudah terbuka khusus untukmu.
              </p>
              <BookActionBtn label="Next" onClick={onNext} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="relative z-20 shrink-0 font-editorial italic text-[13px] text-[#8B7377]">
        Hint: tanggal yang paling berarti untuk kita
      </p>
    </div>
  );
}

/* ============================================================================
 * PAGE 3 — "20" + CHILDHOOD STICKER + HAPPY BIRTHDAY MY FAVORITE PERSON
 * ========================================================================== */
export function Page3Milestone20({
  onNext,
  slotPhotos,
  onInspectPhoto,
}: CommonPageProps) {
  return (
    <div className="relative w-full h-full scrapbook-paper flex flex-col items-center justify-between px-6 pt-14 pb-7 overflow-hidden text-center">
      <FloatingHearts mode="subtle" lightTone={false} />

      {/* Soft breathing rose glow behind the 20 */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.16, 1], opacity: [0.06, 0.12, 0.06] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#9B2847] blur-3xl"
      />

      <p className="relative z-20 shrink-0 text-[10.5px] tracking-[0.24em] uppercase text-[#9B2847] font-medium">
        Chapter Twenty
      </p>

      {/* Unified Centerpiece: Breathing Giant "20" + Gently Swaying Childhood Sticker */}
      <div className="relative z-20 flex flex-col items-center my-auto w-full">
        <div className="relative flex items-center justify-center mb-2">
          <motion.span
            animate={{ scale: [1, 1.03, 1], y: [0, -3, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="font-editorial text-[8.8rem] sm:text-[10.2rem] leading-[0.82] font-normal text-[#9B2847] tracking-tighter tabular-nums select-none"
          >
            20
          </motion.span>

          {/* Adorable tilted childhood sticker with smooth floating rock */}
          <motion.div
            animate={{ y: [0, -6, 0], rotate: [4.5, 7.5, 4.5] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ rotate: 0, scale: 1.04 }}
            className="relative -ml-7 mt-9 w-[116px] sm:w-[130px] bg-[#FFFDFB] p-1.5 pb-3 rounded-[4px] shadow-[0_14px_28px_-10px_rgba(42,29,31,0.3)] border border-[#E7D8DC]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3.5 bg-[#EBD5DA]/85 border border-[#DFC4CB]/70 -rotate-2"
            />
            <div className="aspect-[3/3.6] w-full overflow-hidden bg-[#EAE2DA]">
              <ResilientImage
                src={slotPhotos.childhood}
                alt="Foto masa kecil Oji Saputra"
                objectPosition="48% 51%"
                onClick={() =>
                  onInspectPhoto(slotPhotos.childhood, 'Oji kecil yang menggemaskan')
                }
                className="w-full h-full object-cover scale-[1.84]"
              />
            </div>
            <p className="font-editorial italic text-[13px] text-[#6E595C] mt-1.5 leading-none">
              little Oji
            </p>
          </motion.div>
        </div>

        <motion.h2
          animate={{ y: [0, -2.5, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="font-editorial text-[2.15rem] sm:text-[2.45rem] leading-[1.08] font-medium text-[#2A1D1F] mt-2"
        >
          Happy Birthday
          <span className="block italic text-[#9B2847] font-normal">
            My Favorite Person
          </span>
        </motion.h2>

        <p className="text-[12.5px] sm:text-[13px] leading-relaxed text-[#6E595C] max-w-[295px] mt-2.5">
          Dari anak kecil manis berlesung pipi, sampai jadi laki-laki hebat
          berusia 20 tahun yang paling aku sayang.
        </p>
      </div>

      <div className="relative z-20 shrink-0 pt-2">
        <BookActionBtn label="Next" onClick={onNext} />
      </div>
    </div>
  );
}

/* ============================================================================
 * PAGE 4 — UNIFIED SINGLE-SCREEN PHOTO + ROMANTIC BIRTHDAY LETTER (NO SCROLL!)
 * ========================================================================== */
export function Page4BirthdayWish({
  onNext,
  slotPhotos,
  onInspectPhoto,
}: CommonPageProps) {
  return (
    <div className="relative w-full h-full scrapbook-paper flex flex-col justify-between px-4 sm:px-6 pt-13 pb-6 overflow-hidden">
      <FloatingHearts mode="subtle" lightTone={false} />

      {/* Unified Scrapbook Letter Card */}
      <div className="relative z-20 flex-1 min-h-0 bg-[#FFFDFB] border border-[#E6D6DA] rounded-xl shadow-[0_14px_34px_-18px_rgba(42,29,31,0.2)] p-3.5 sm:p-5 flex flex-col justify-between">
        {/* Top Row: Gently Swaying Taped Couple Photo + Greeting Title */}
        <div className="shrink-0 flex items-center gap-3 pb-2.5 border-b border-[#EFE3E6]">
          <motion.div
            animate={{ rotate: [-3.5, -1.2, -3.5], y: [0, -3, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ rotate: 0, scale: 1.04 }}
            className="relative shrink-0 w-[82px] sm:w-[94px] bg-[#FFFDFB] p-1.5 pb-2.5 border border-[#E5D4D8] shadow-md"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-3 bg-[#EEDCE1]/90 rotate-2"
            />
            <div className="aspect-[3/3.6] w-full overflow-hidden bg-[#EFE6E0]">
              <ResilientImage
                src={slotPhotos.birthdayLetter}
                alt="Foto berdua Oji"
                objectPosition="50% 22%"
                onClick={() =>
                  onInspectPhoto(slotPhotos.birthdayLetter, 'Selamat Hari ulang tahun, sayang!')
                }
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <div className="min-w-0">
            <p className="text-[9.5px] tracking-[0.2em] uppercase text-[#9B2847] font-medium">
              Sepucuk Doa Untukmu
            </p>
            <h2 className="font-editorial text-[1.45rem] sm:text-[1.7rem] leading-[1.1] font-medium text-[#2A1D1F] mt-0.5">
              Selamat Hari ulang tahun, sayang!
            </h2>
            <p className="text-[10.5px] text-[#8A7175] mt-0.5 italic font-editorial">
              Ketuk foto untuk memperbesar
            </p>
          </div>
        </div>

        {/* All 3 Exact Paragraphs cleanly spaced */}
        <div className="flex-1 min-h-0 flex flex-col justify-center py-2 space-y-2 text-[11.5px] sm:text-[12.4px] leading-[1.54] text-[#3E2E31] stationery-rules overflow-y-auto">
          {BIRTHDAY_WISH_PARAGRAPHS.map((paragraph, idx) => (
            <p
              key={idx}
              className={
                idx === BIRTHDAY_WISH_PARAGRAPHS.length - 1
                  ? 'font-editorial italic text-[16.5px] sm:text-[18px] text-[#9B2847] font-medium pt-0.5'
                  : ''
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Always-visible Footer inside card */}
        <div className="shrink-0 pt-2.5 border-t border-[#EFE3E6] flex items-center justify-between gap-2">
          <span className="font-editorial italic text-[12px] text-[#8A7175]">
            With endless love
          </span>
          <BookActionBtn label="Next" onClick={onNext} />
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * PAGE 5 — FULL-BLEED PALEMBANG MAP + 2 FLOATING POLAROIDS (ZERO SCROLL)
 * ========================================================================== */
export function Page5PalembangMap({
  onNext,
  slotPhotos,
  onInspectPhoto,
}: CommonPageProps) {
  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden">
      {/* Full-bleed vintage Palembang & Sungai Musi map */}
      <div className="absolute inset-0 z-0">
        <PalembangMapSvg />
      </div>

      {/* Top Title */}
      <div className="relative z-10 shrink-0 text-center pt-13 px-5">
        <p className="text-[10px] tracking-[0.22em] uppercase text-[#9B2847] font-medium">
          2°59&apos;S · 104°45&apos;E
        </p>
        <h2 className="font-editorial text-[1.9rem] sm:text-[2.05rem] leading-tight font-medium text-[#2A1D1F]">
          Cerita Kita di Palembang
        </h2>
      </div>

      {/* Center Collage: 2 Gently Drifting Aesthetic Polaroids over the Map */}
      <div className="relative z-10 flex-1 min-h-0 flex items-center justify-center px-4 my-1">
        <div className="relative w-full max-w-[350px] h-[295px] sm:h-[340px]">
          {/* Polaroid 1 — Top-Left with slow floating sway */}
          <motion.figure
            animate={{ y: [0, -6, 0], rotate: [-6, -3.5, -6] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ rotate: 0, scale: 1.04, zIndex: 30 }}
            className="absolute top-0 left-2 sm:left-3 w-[154px] sm:w-[172px] bg-[#FFFDFB] p-1.5 pb-3 border border-[#E4D6C8] shadow-[0_14px_28px_-10px_rgba(42,29,31,0.3)] z-10"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3 bg-[#EFE4D3]/90 -rotate-2"
            />
            <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#EBE2D6]">
              <ResilientImage
                src={slotPhotos.palembangOne}
                alt="Kenangan di Palembang pertama"
                objectPosition="50% 42%"
                onClick={() =>
                  onInspectPhoto(slotPhotos.palembangOne, 'Palembang — Awal cerita kita')
                }
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-1.5 text-center">
              <div className="inline-flex items-center gap-1 text-[9px] font-semibold tracking-[0.16em] uppercase text-[#9B2847]">
                <MapPin className="w-2.5 h-2.5" strokeWidth={2} />
                <span>Palembang</span>
              </div>
              <p className="font-editorial italic text-[13.5px] text-[#2A1D1F] leading-tight">
                Awal langkah kita
              </p>
            </figcaption>
          </motion.figure>

          {/* Polaroid 2 — Bottom-Right with offset floating sway */}
          <motion.figure
            animate={{ y: [0, 6, 0], rotate: [5.5, 3, 5.5] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ rotate: 0, scale: 1.04, zIndex: 30 }}
            className="absolute bottom-0 right-2 sm:right-3 w-[154px] sm:w-[172px] bg-[#FFFDFB] p-1.5 pb-3 border border-[#E4D6C8] shadow-[0_14px_28px_-10px_rgba(42,29,31,0.3)] z-20"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3 bg-[#EEDCE1]/90 rotate-2"
            />
            <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#EBE2D6]">
              <ResilientImage
                src={slotPhotos.palembangTwo}
                alt="Kenangan di Palembang kedua"
                objectPosition="50% 24%"
                onClick={() =>
                  onInspectPhoto(slotPhotos.palembangTwo, 'Palembang — Rasa yang makin dalam')
                }
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-1.5 text-center">
              <div className="inline-flex items-center gap-1 text-[9px] font-semibold tracking-[0.16em] uppercase text-[#9B2847]">
                <MapPin className="w-2.5 h-2.5" strokeWidth={2} />
                <span>Palembang</span>
              </div>
              <p className="font-editorial italic text-[13.5px] text-[#2A1D1F] leading-tight">
                Selalu jadi rumah
              </p>
            </figcaption>
          </motion.figure>
        </div>
      </div>

      {/* Bottom Vellum Note + Always-visible Next */}
      <div className="relative z-10 shrink-0 mx-4 mb-6 bg-[#FBF6F0]/92 backdrop-blur-xs border border-[#DFD2C3] rounded-xl px-4 py-3 shadow-sm flex flex-col items-center text-center gap-2.5">
        <p className="text-[11.5px] sm:text-[12.5px] leading-relaxed text-[#4A3A3D]">
          Di setiap sudut kota Palembang, ada jejak tawa dan cerita sederhana
          yang selalu bikin hati pulang—karena ada kamu di sebelahku.
        </p>
        <BookActionBtn label="Next" onClick={onNext} />
      </div>
    </div>
  );
}

/* ============================================================================
 * PAGE 6 — "KENAPA KAMU SPESIAL BANGET?" (3 BREATHING KEEPSAKE CARDS)
 * ========================================================================== */
export function Page6WhySpecial({ onNext }: { onNext: () => void }) {
  return (
    <div className="relative w-full h-full scrapbook-paper flex flex-col justify-between px-5 sm:px-6 pt-14 pb-7 overflow-hidden">
      <FloatingHearts mode="subtle" lightTone={false} />

      <div className="relative z-20 shrink-0 text-center">
        <p className="text-[10px] tracking-[0.22em] uppercase text-[#9B2847] font-medium">
          Tiga Hal yang Paling Aku Syukuri
        </p>
        <h2 className="font-editorial text-[1.95rem] sm:text-[2.15rem] leading-[1.1] font-medium text-[#2A1D1F] mt-1">
          Kenapa kamu spesial banget?
        </h2>
      </div>

      {/* 3 Tactile Cards with smooth gentle floating rhythm */}
      <div className="relative z-20 space-y-2.5 my-auto py-2">
        {SPECIAL_REASONS.map((card, i) => (
          <motion.article
            key={card.number}
            animate={{ y: [0, i % 2 === 0 ? -3.5 : 3.5, 0] }}
            transition={{
              duration: 4.4 + i * 0.7,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            whileHover={{ scale: 1.015 }}
            className="bg-[#FFFDFB] border border-[#E6D5DA] rounded-xl px-4 py-3.5 shadow-[0_8px_22px_-16px_rgba(42,29,31,0.22)] flex items-start gap-3.5"
          >
            <motion.div
              animate={{ scale: [1, 1.07, 1] }}
              transition={{
                duration: 3.4,
                delay: i * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="shrink-0 w-9 h-9 rounded-full bg-[#F8E7EC] text-[#9B2847] flex items-center justify-center font-editorial italic text-lg font-medium tabular-nums mt-0.5"
            >
              {card.number}
            </motion.div>
            <div className="min-w-0">
              <h3 className="font-editorial text-[1.35rem] leading-tight font-semibold text-[#2A1D1F]">
                {card.title}
              </h3>
              <p className="text-[12px] sm:text-[12.8px] leading-[1.52] text-[#5C494D] mt-1">
                {card.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="relative z-20 shrink-0 flex justify-center pt-1">
        <BookActionBtn label="Next" onClick={onNext} />
      </div>
    </div>
  );
}

/* ============================================================================
 * PAGE 7 — "I LOVE U" + POLAROID + LONG SWEET LETTER (FIXED NEXT BUTTON!)
 * ========================================================================== */
export function Page7ILoveU({
  onNext,
  slotPhotos,
  onInspectPhoto,
}: CommonPageProps) {
  const [sheet, setSheet] = useState<0 | 1>(0);

  return (
    <div className="relative w-full h-full scrapbook-paper flex flex-col justify-between px-4 sm:px-5 pt-13 pb-6 overflow-hidden">
      <FloatingHearts mode="subtle" lightTone={false} />

      {/* Top Row: "I Love U" + Compact Swaying Photobooth Polaroid */}
      <div className="relative z-20 shrink-0 flex items-center justify-between gap-3 px-1">
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex-1 min-w-0"
        >
          <p className="text-[9.5px] tracking-[0.22em] uppercase text-[#9B2847] font-medium">
            Dari Hatiku
          </p>
          <h2 className="font-editorial italic text-[2.65rem] sm:text-[3rem] leading-[0.94] text-[#9B2847] font-normal mt-0.5">
            I Love U
          </h2>
          <p className="font-editorial italic text-[13px] text-[#6E595C] mt-1.5 leading-snug">
            My favorite smile, in every single frame.
          </p>
        </motion.div>

        <motion.figure
          animate={{ y: [0, -4.5, 0], rotate: [2.5, 5, 2.5] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ rotate: 0, scale: 1.04 }}
          className="relative shrink-0 w-[98px] sm:w-[110px] bg-[#FFFDFB] p-1.5 pb-2.5 border border-[#E5D4D8] shadow-[0_12px_24px_-10px_rgba(42,29,31,0.28)]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-3 bg-[#EEDCE1]/90 -rotate-2"
          />
          <div className="aspect-[3/3.9] w-full overflow-hidden bg-[#EFE6E0]">
            <ResilientImage
              src={slotPhotos.loveLetter}
              alt="Foto polaroid photobooth berdua"
              objectPosition="50% 50%"
              onClick={() =>
                onInspectPhoto(slotPhotos.loveLetter, 'I Love U — My favorite smile')
              }
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="font-editorial italic text-[11px] text-center text-[#6E595C] mt-1 leading-none">
            always us
          </figcaption>
        </motion.figure>
      </div>

      {/* Middle: Interactive 2-Sheet Long Romantic Letter Card (flex-1 min-h-0 so it NEVER pushes Next away!) */}
      <div className="relative z-20 flex-1 min-h-0 my-2.5 bg-[#FFFDFB] border border-[#E6D6DA] rounded-xl px-4 py-3 shadow-[0_10px_26px_-18px_rgba(42,29,31,0.2)] flex flex-col overflow-hidden">
        <div className="shrink-0 flex items-center justify-between pb-2 border-b border-[#F1E5E8]">
          <span className="font-editorial italic text-[13.5px] text-[#9B2847]">
            Untukmu, selamanya
          </span>
          <div className="flex items-center gap-1 bg-[#F6ECEE] p-0.5 rounded-md">
            <button
              type="button"
              onClick={() => setSheet(0)}
              className={`px-2.5 py-0.5 text-[11px] font-medium rounded transition-colors cursor-pointer ${
                sheet === 0
                  ? 'bg-[#FFFDFB] text-[#9B2847] shadow-xs'
                  : 'text-[#7A6468] hover:text-[#2A1D1F]'
              }`}
            >
              Bagian 1
            </button>
            <button
              type="button"
              onClick={() => setSheet(1)}
              className={`px-2.5 py-0.5 text-[11px] font-medium rounded transition-colors cursor-pointer ${
                sheet === 1
                  ? 'bg-[#FFFDFB] text-[#9B2847] shadow-xs'
                  : 'text-[#7A6468] hover:text-[#2A1D1F]'
              }`}
            >
              Bagian 2
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto py-2 pr-0.5 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={sheet}
              initial={{ opacity: 0, x: sheet === 0 ? -10 : 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: sheet === 0 ? 10 : -10 }}
              transition={{ duration: 0.28, ease: EASE_BOOK }}
              className="space-y-2.5 text-[11.8px] sm:text-[12.5px] leading-[1.58] text-[#3E2E31]"
            >
              {sheet === 0 ? (
                <>
                  <p>{LONG_ROMANTIC_LETTER[0]}</p>
                  <p>{LONG_ROMANTIC_LETTER[1]}</p>
                </>
              ) : (
                <>
                  <p>{LONG_ROMANTIC_LETTER[2]}</p>
                  <p>{LONG_ROMANTIC_LETTER[3]}</p>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="shrink-0 pt-1.5 border-t border-[#F1E5E8] flex items-center justify-center">
          {sheet === 0 ? (
            <button
              type="button"
              onClick={() => setSheet(1)}
              className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#9B2847] hover:text-[#7A1B35] cursor-pointer py-0.5"
            >
              <span>Baca lanjutan surat (Bagian 2)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSheet(0)}
              className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#7A6468] hover:text-[#2A1D1F] cursor-pointer py-0.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Bagian 1</span>
            </button>
          )}
        </div>
      </div>

      {/* Dedicated Bottom Next Button — NEVER overlapped or clipped */}
      <div className="relative z-20 shrink-0 flex justify-center pt-1">
        <BookActionBtn label="Next" onClick={onNext} />
      </div>
    </div>
  );
}

/* ============================================================================
 * PAGE 8 — WATERCOLOR FLOWERS & OUR RELATIONSHIP (GUARANTEED NEXT BUTTON!)
 * ========================================================================== */
export function Page8Flowers({ onNext }: { onNext: () => void }) {
  return (
    <div className="relative w-full h-full scrapbook-paper flex flex-col items-center justify-between px-5 sm:px-6 pt-13 pb-6 overflow-hidden text-center">
      <FloatingHearts mode="subtle" lightTone={false} />

      {/* Gently swaying watercolor bouquet constrained cleanly so text & Next button ALWAYS fit */}
      <motion.div
        animate={{ y: [0, -5, 0], rotate: [-1.4, 1.4, -1.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-20 shrink-0 w-full flex justify-center"
      >
        <ResilientImage
          src={GENERATED_ART.floralBouquet}
          alt="Ilustrasi buket bunga mawar dan ranunculus"
          objectPosition="50% 50%"
          className="h-[170px] sm:h-[205px] w-auto object-contain mx-auto mix-blend-multiply select-none"
        />
      </motion.div>

      {/* Poetic Floral Story */}
      <div className="relative z-20 flex-1 min-h-0 flex flex-col justify-center max-w-[340px] mx-auto py-1">
        <p className="text-[9.5px] tracking-[0.22em] uppercase text-[#9B2847] font-medium">
          Tentang Bunga &amp; Kita
        </p>
        <h2 className="font-editorial text-[1.75rem] sm:text-[2rem] leading-[1.08] font-medium text-[#2A1D1F] mt-0.5">
          Tumbuh Pelan,{' '}
          <span className="italic text-[#9B2847] font-normal">Mekar Bersamamu</span>
        </h2>

        <div className="w-10 h-px bg-[#D9C6C9] mx-auto my-2" />

        <div className="space-y-2 text-[11.5px] sm:text-[12.3px] leading-[1.54] text-[#4C3B3E]">
          <p>{FLOWER_STORY_PARAGRAPHS[0]}</p>
          <p>{FLOWER_STORY_PARAGRAPHS[1]}</p>
        </div>

        <p className="mt-2.5 font-editorial italic text-[14.5px] sm:text-[15.5px] text-[#9B2847]">
          “Bunga terindah selalu tumbuh di tempat ia paling disayang.”
        </p>
      </div>

      {/* Dedicated Always-Visible Next Button to Final Page */}
      <div className="relative z-20 shrink-0 pt-2">
        <BookActionBtn label="Next" onClick={onNext} />
      </div>
    </div>
  );
}

/* ============================================================================
 * PAGE 9 — VELVET & CANDLELIGHT FINAL HAPPY BIRTHDAY PAGE (LIVING MOTION)
 * ========================================================================== */
export function Page9Closing({
  slotPhotos,
  onRestart,
  onSendLoveBurst,
  loveCount,
  onInspectPhoto,
}: {
  slotPhotos: Record<PhotoSlotKey, string>;
  onRestart: () => void;
  onSendLoveBurst: () => void;
  loveCount: number;
  onInspectPhoto: (src: string, caption: string) => void;
}) {
  return (
    <div className="relative w-full h-full velvet-cover text-[#FBF6F0] flex flex-col items-center justify-between px-6 pt-14 pb-8 overflow-hidden text-center">
      {/* Breathing candlelight glow & glowing celebration hearts */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.15, 1], opacity: [0.22, 0.35, 0.22] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-[#B23A5B] blur-3xl"
      />
      <FloatingHearts mode="celebration" burstKey={loveCount} lightTone />

      {/* Embossed gold-foil double hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#DFBC94]/35 rounded-[4px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5.5 border border-[#DFBC94]/18 rounded-[2px]"
      />

      <motion.div
        animate={{ opacity: [0.78, 1, 0.78] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-20 shrink-0 flex items-center gap-2 text-[10.5px] tracking-[0.24em] uppercase text-[#DFBC94]/90"
      >
        <Sparkles className="w-3 h-3" strokeWidth={1.6} />
        <span>With All My Love</span>
        <Sparkles className="w-3 h-3" strokeWidth={1.6} />
      </motion.div>

      <div className="relative z-20 flex flex-col items-center my-auto px-2">
        {/* Gently Floating Archival Oval Keepsake Frame */}
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [-1.5, 1.5, -1.5] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[100px] h-[126px] rounded-full p-1 bg-gradient-to-b from-[#E5C5A0]/85 to-[#9B2847]/65 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.55)] mb-4"
        >
          <div className="w-full h-full rounded-full overflow-hidden bg-[#2D0E19]">
            <ResilientImage
              src={slotPhotos.closingKeepsake}
              alt="Kenangan manis bersama Oji"
              objectPosition="50% 42%"
              onClick={() =>
                onInspectPhoto(slotPhotos.closingKeepsake, 'Happy 20th Birthday, Oji!')
              }
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        <motion.h2
          animate={{ y: [0, -2.5, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="font-editorial text-[2.25rem] sm:text-[2.6rem] leading-[1.06] font-normal text-[#FBF6F0]"
        >
          Happy 20th Birthday,
          <span className="block italic text-[#EACAA4] mt-1 font-medium">
            Oji Saputra
          </span>
        </motion.h2>

        <p className="mt-3.5 text-[12.2px] sm:text-[13px] leading-[1.64] text-[#EFE0E4]/88 max-w-[295px]">
          Semoga tahun ke-20 ini dipenuhi langkah yang lapang, mimpi yang
          terwujud, dan tawa yang tak pernah habis. Terima kasih sudah menjadi
          rumah terindahku.
        </p>

        <p className="mt-2.5 font-editorial italic text-[17.5px] text-[#EACAA4]">
          I Love You 3000, always.
        </p>
      </div>

      {/* Bottom Interactive Actions */}
      <div className="relative z-20 shrink-0 flex items-center justify-center gap-2.5 pt-2">
        <motion.button
          type="button"
          whileHover={{ y: -1.5, scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={onSendLoveBurst}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium text-[#240913] bg-gradient-to-r from-[#E6C7A2] via-[#F2DAC0] to-[#DFBC94] rounded-full shadow-[0_10px_26px_-8px_rgba(223,188,148,0.5)] cursor-pointer whitespace-nowrap"
        >
          <Heart className="w-3.5 h-3.5 fill-current" />
          <span>Kirim Hati{loveCount > 0 ? ` (${loveCount})` : ''}</span>
        </motion.button>

        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[12.5px] font-medium text-[#FBF6F0]/90 bg-[#FBF6F0]/10 hover:bg-[#FBF6F0]/18 border border-[#DFBC94]/30 rounded-full transition-colors cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.7} />
          <span>Ulangi</span>
        </button>
      </div>
    </div>
  );
}
