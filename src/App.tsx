import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Images, ChevronLeft, X } from 'lucide-react';
import { DEFAULT_SLOT_PHOTOS, PhotoSlotKey } from './data/memoryBookData';
import {
  Page1Cover,
  Page2Passcode,
  Page3Milestone20,
  Page4BirthdayWish,
  Page5PalembangMap,
  Page6WhySpecial,
  Page7ILoveU,
  Page8Flowers,
  Page9Closing,
} from './components/BookPages';
import { PhotoManagerModal } from './components/PhotoManagerModal';
import { romanticMusic } from './utils/romanticMusic';

const TOTAL_PAGES = 9;
const STORAGE_KEY = 'oji_memory_book_photos_v2';

// Authentic 3D hinged book-page turn transitions
const bookLeafVariants = {
  enter: (direction: number) => ({
    rotateY: direction > 0 ? 78 : -78,
    opacity: 0.25,
    scale: 0.96,
  }),
  center: {
    rotateY: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
  exit: (direction: number) => ({
    rotateY: direction > 0 ? -82 : 82,
    opacity: 0.15,
    scale: 0.96,
    transition: {
      duration: 0.48,
      ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
    },
  }),
};

function loadSavedPhotos(): Record<PhotoSlotKey, string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SLOT_PHOTOS;
    const parsed = JSON.parse(raw) as Partial<Record<PhotoSlotKey, string>>;
    return { ...DEFAULT_SLOT_PHOTOS, ...parsed };
  } catch {
    return DEFAULT_SLOT_PHOTOS;
  }
}

export default function App() {
  const [page, setPage] = useState<number>(1);
  const [direction, setDirection] = useState<number>(1);
  const [unlocked, setUnlocked] = useState<boolean>(false);
  const [musicOn, setMusicOn] = useState<boolean>(false);
  const [userMuted, setUserMuted] = useState<boolean>(false);
  const [photoModalOpen, setPhotoModalOpen] = useState<boolean>(false);
  const [slotPhotos, setSlotPhotos] =
    useState<Record<PhotoSlotKey, string>>(loadSavedPhotos);
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(
    null
  );
  const [loveCount, setLoveCount] = useState<number>(0);

  // Sync audio playback state and auto-unlock on first user interaction
  useEffect(() => {
    const unsub = romanticMusic.subscribe((playing) => {
      setMusicOn(playing);
    });

    const tryAutoplay = () => {
      if (!userMuted) {
        romanticMusic.start().catch(() => {});
      }
    };

    tryAutoplay();

    const unlockOnGesture = () => {
      if (!userMuted && !romanticMusic.getPlaying()) {
        romanticMusic.start().catch(() => {});
      }
    };

    window.addEventListener('pointerdown', unlockOnGesture, { passive: true });
    window.addEventListener('keydown', unlockOnGesture);

    return () => {
      unsub();
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
      romanticMusic.stop();
    };
  }, [userMuted]);

  const toggleMusic = async () => {
    if (musicOn) {
      romanticMusic.stop();
      setUserMuted(true);
    } else {
      setUserMuted(false);
      await romanticMusic.start();
    }
  };

  const ensureMusicPlaying = async () => {
    if (!userMuted && !romanticMusic.getPlaying()) {
      await romanticMusic.start();
    }
  };

  const goToPage = useCallback(
    (target: number) => {
      if (target < 1 || target > TOTAL_PAGES) return;
      if (target > 2 && !unlocked) return;
      setDirection(target >= page ? 1 : -1);
      setPage(target);
      romanticMusic.playChime('page');
    },
    [page, unlocked]
  );

  const handleStartBook = async () => {
    await ensureMusicPlaying();
    goToPage(2);
  };

  const handleUnlock = async () => {
    await ensureMusicPlaying();
    setUnlocked(true);
    romanticMusic.playChime('success');
  };

  const handleNext = useCallback(() => {
    goToPage(page + 1);
  }, [goToPage, page]);

  const handlePrev = useCallback(() => {
    goToPage(page - 1);
  }, [goToPage, page]);

  const handleRestart = () => {
    setUnlocked(false);
    setDirection(-1);
    setPage(1);
    romanticMusic.playChime('page');
  };

  const handleSendLoveBurst = async () => {
    await ensureMusicPlaying();
    setLoveCount((c) => c + 1);
    romanticMusic.playChime('success');
  };

  const handleSelectPhoto = (slot: PhotoSlotKey, src: string) => {
    setSlotPhotos((prev) => {
      const next = { ...prev, [slot]: src };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const handleResetPhotos = () => {
    setSlotPhotos(DEFAULT_SLOT_PHOTOS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightbox) setLightbox(null);
        else if (photoModalOpen) setPhotoModalOpen(false);
        return;
      }
      if (lightbox || photoModalOpen) return;
      if (e.key === 'ArrowRight') {
        if (page === 1) goToPage(2);
        else if (page >= 2 && unlocked && page < TOTAL_PAGES) goToPage(page + 1);
      } else if (e.key === 'ArrowLeft' && page > 1) {
        goToPage(page - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goToPage, lightbox, page, photoModalOpen, unlocked]);

  const isDarkPage = page === 1 || page === 9;
  const progressPercent = (page / TOTAL_PAGES) * 100;

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#190A10] flex items-center justify-center sm:p-5">
      {/* Dreamy candlelit velvet ambient background on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block fixed inset-0 bg-[radial-gradient(ellipse_at_25%_20%,rgba(155,40,71,0.32)_0%,transparent_52%),radial-gradient(ellipse_at_78%_80%,rgba(223,188,148,0.16)_0%,transparent_50%),linear-gradient(160deg,#1B0A11_0%,#290F1A_55%,#14070C_100%)]"
      />

      {/* Portrait Keepsake Storybook Container: Fullscreen on Mobile, Luxury Physical Book on Desktop */}
      <div
        className="relative w-full h-full sm:w-[430px] sm:h-[min(90dvh,780px)] sm:rounded-[20px]"
        style={{ perspective: '2200px' }}
      >
        {/* Realistic stacked gilded paper edges on right side (desktop physical book depth) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute top-2.5 bottom-2.5 -right-2 w-2.5 rounded-r-md bg-gradient-to-b from-[#EBDCC8] via-[#DFCDB7] to-[#D4BEA4] shadow-lg"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute top-1.5 bottom-1.5 -right-1 w-1.5 rounded-r-md bg-[#F6ECE0] border-r border-[#D6C3AE]"
        />

        {/* Book Shell */}
        <div className="relative w-full h-full sm:rounded-[18px] overflow-hidden shadow-[0_32px_90px_-18px_rgba(0,0,0,0.78)] sm:ring-1 sm:ring-[#DFBC94]/25 bg-[#2A0D17]">
          {/* Subtle tactile left book-binding spine fold */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-6 spine-edge z-30"
          />

          {/* Compact Floating Top Bar inside the Book (Zero clutter, single-line controls) */}
          <header className="absolute top-0 inset-x-0 z-40 px-4 pt-3.5 flex items-center justify-between gap-2 pointer-events-none">
            <div className="pointer-events-auto flex items-center gap-1.5">
              {page > 1 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Halaman sebelumnya"
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    isDarkPage
                      ? 'bg-[#FBF6F0]/12 hover:bg-[#FBF6F0]/22 text-[#FBF6F0]'
                      : 'bg-[#2A1D1F]/7 hover:bg-[#2A1D1F]/14 text-[#2A1D1F]'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.8} />
                </button>
              )}
              <span
                className={`text-[11px] font-medium tracking-[0.16em] tabular-nums px-1 ${
                  isDarkPage ? 'text-[#DFBC94]/85' : 'text-[#8B7377]'
                }`}
              >
                {String(page).padStart(2, '0')} / {String(TOTAL_PAGES).padStart(2, '0')}
              </span>
            </div>

            <div className="pointer-events-auto flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPhotoModalOpen(true)}
                aria-label="Atur foto kenangan"
                title="Ubah atau ganti foto"
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isDarkPage
                    ? 'bg-[#FBF6F0]/12 hover:bg-[#FBF6F0]/22 text-[#FBF6F0]'
                    : 'bg-[#2A1D1F]/7 hover:bg-[#2A1D1F]/14 text-[#5D4B4E]'
                }`}
              >
                <Images className="w-3.5 h-3.5" strokeWidth={1.8} />
              </button>

              <button
                type="button"
                onClick={toggleMusic}
                aria-pressed={musicOn}
                className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isDarkPage
                    ? 'bg-[#FBF6F0]/14 hover:bg-[#FBF6F0]/24 text-[#FBF6F0] border border-[#DFBC94]/25'
                    : 'bg-[#FFFDFB]/85 hover:bg-[#FFFDFB] text-[#2A1D1F] border border-[#E2D2D6] shadow-xs'
                }`}
              >
                {musicOn ? (
                  <Volume2
                    className={`w-3.5 h-3.5 ${isDarkPage ? 'text-[#EACAA4]' : 'text-[#9B2847]'}`}
                    strokeWidth={1.9}
                  />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 opacity-70" strokeWidth={1.9} />
                )}
                <span>{musicOn ? 'Musik' : 'Putar'}</span>
              </button>
            </div>
          </header>

          {/* Animated 3D Book-Turn Page Stage */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.main
              key={page}
              custom={direction}
              variants={bookLeafVariants}
              initial="enter"
              animate="center"
              exit="exit"
              style={{
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
              }}
              className="relative w-full h-full"
            >
              {page === 1 && <Page1Cover onStart={handleStartBook} />}

              {page === 2 && (
                <Page2Passcode
                  unlocked={unlocked}
                  onUnlock={handleUnlock}
                  onNext={handleNext}
                />
              )}

              {page === 3 && (
                <Page3Milestone20
                  onNext={handleNext}
                  slotPhotos={slotPhotos}
                  onInspectPhoto={(src, caption) => setLightbox({ src, caption })}
                />
              )}

              {page === 4 && (
                <Page4BirthdayWish
                  onNext={handleNext}
                  slotPhotos={slotPhotos}
                  onInspectPhoto={(src, caption) => setLightbox({ src, caption })}
                />
              )}

              {page === 5 && (
                <Page5PalembangMap
                  onNext={handleNext}
                  slotPhotos={slotPhotos}
                  onInspectPhoto={(src, caption) => setLightbox({ src, caption })}
                />
              )}

              {page === 6 && <Page6WhySpecial onNext={handleNext} />}

              {page === 7 && (
                <Page7ILoveU
                  onNext={handleNext}
                  slotPhotos={slotPhotos}
                  onInspectPhoto={(src, caption) => setLightbox({ src, caption })}
                />
              )}

              {page === 8 && <Page8Flowers onNext={handleNext} />}

              {page === 9 && (
                <Page9Closing
                  slotPhotos={slotPhotos}
                  onRestart={handleRestart}
                  onSendLoveBurst={handleSendLoveBurst}
                  loveCount={loveCount}
                  onInspectPhoto={(src, caption) => setLightbox({ src, caption })}
                />
              )}
            </motion.main>
          </AnimatePresence>

          {/* Whisper-thin reading progress hairline along bottom edge */}
          <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-black/10 z-40">
            <motion.div
              className={`h-full ${isDarkPage ? 'bg-[#DFBC94]' : 'bg-[#9B2847]'}`}
              initial={false}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      </div>

      {/* Photo Customization Drawer */}
      <PhotoManagerModal
        open={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        slotPhotos={slotPhotos}
        onSelectPhoto={handleSelectPhoto}
        onResetPhotos={handleResetPhotos}
      />

      {/* Fullscreen Photo Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-[#14070C]/92 backdrop-blur-xs flex flex-col items-center justify-center p-5"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Tutup foto"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#FBF6F0]/15 hover:bg-[#FBF6F0]/25 text-[#FBF6F0] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.8} />
            </button>

            <motion.figure
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-md w-full flex flex-col items-center"
            >
              <img
                src={lightbox.src}
                alt={lightbox.caption}
                referrerPolicy="no-referrer"
                className="max-h-[75dvh] w-auto object-contain rounded-sm bg-[#FFFDFB] p-2 shadow-2xl"
              />
              <figcaption className="mt-3.5 font-editorial italic text-xl text-[#FBF6F0]/90 text-center">
                {lightbox.caption}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
