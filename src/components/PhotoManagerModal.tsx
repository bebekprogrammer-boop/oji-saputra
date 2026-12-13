import { ChangeEvent, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, RotateCcw, Check } from 'lucide-react';
import {
  DRIVE_PHOTOS,
  PhotoSlotKey,
  SLOT_LABELS,
} from '../data/memoryBookData';

interface PhotoManagerModalProps {
  open: boolean;
  onClose: () => void;
  slotPhotos: Record<PhotoSlotKey, string>;
  onSelectPhoto: (slot: PhotoSlotKey, src: string) => void;
  onResetPhotos: () => void;
}

const SLOT_ORDER: PhotoSlotKey[] = [
  'childhood',
  'birthdayLetter',
  'palembangOne',
  'palembangTwo',
  'loveLetter',
  'closingKeepsake',
];

export function PhotoManagerModal({
  open,
  onClose,
  slotPhotos,
  onSelectPhoto,
  onResetPhotos,
}: PhotoManagerModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const activeUploadSlot = useRef<PhotoSlotKey | null>(null);

  const handleUploadClick = (slot: PhotoSlotKey) => {
    activeUploadSlot.current = slot;
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const slot = activeUploadSlot.current;
    if (!file || !slot) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onSelectPhoto(slot, reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#2A211C]/45 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#FAF6F0] border-l border-[#DFD6C7] shadow-2xl flex flex-col"
            aria-label="Atur Foto Buku Kenangan"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#E5DACB]">
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-[#2A211C]">
                  Atur Foto Kenangan
                </h2>
                <p className="text-xs text-[#6C5D54] mt-0.5">
                  Pilih dari foto Google Drive atau unggah foto baru
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center rounded-full text-[#6C5D54] hover:text-[#2A211C] hover:bg-[#EFE8DC] transition-colors cursor-pointer"
                aria-label="Tutup panel foto"
              >
                <X className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-7 gentle-scroll">
              {SLOT_ORDER.map((slot) => {
                const meta = SLOT_LABELS[slot];
                const currentSrc = slotPhotos[slot];
                return (
                  <div
                    key={slot}
                    className="pb-6 border-b border-[#E8DFD1] last:border-b-0"
                  >
                    <div className="flex items-baseline justify-between gap-2 mb-3">
                      <div>
                        <p className="text-xs text-[#8E2942] font-medium">
                          {meta.pageHint}
                        </p>
                        <h3 className="text-sm font-semibold text-[#2A211C] font-sans">
                          {meta.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleUploadClick(slot)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8E2942] hover:text-[#701C31] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 px-2 rounded hover:bg-[#F7EAEF]"
                      >
                        <Upload className="w-3.5 h-3.5" strokeWidth={1.8} />
                        Unggah
                      </button>
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                      {DRIVE_PHOTOS.map((photo) => {
                        const isSelected = currentSrc === photo.src;
                        return (
                          <button
                            key={photo.id}
                            type="button"
                            onClick={() => onSelectPhoto(slot, photo.src)}
                            title={photo.label}
                            className={`relative aspect-square overflow-hidden rounded-md border transition-all cursor-pointer ${
                              isSelected
                                ? 'border-[#8E2942] ring-2 ring-[#8E2942]/30'
                                : 'border-[#DFD6C7] opacity-80 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={photo.src}
                              alt={photo.label}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                            {isSelected && (
                              <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#8E2942] text-white flex items-center justify-center shadow-sm">
                                <Check className="w-3 h-3" strokeWidth={2.5} />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="px-6 py-4 border-t border-[#E5DACB] bg-[#F5EFE6] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onResetPhotos}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6C5D54] hover:text-[#2A211C] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2 px-3 rounded-md hover:bg-[#EAE0D2]"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.8} />
                Reset Default
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-xs font-medium text-[#FAF6F0] bg-[#8E2942] hover:bg-[#701C31] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Selesai
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
