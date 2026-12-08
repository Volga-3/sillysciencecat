import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { CatSkin } from '../types/game';
import { SillyCatAvatar } from './SillyCatAvatar';

interface SkinUnlockModalProps {
  skin: CatSkin;
  onEquip: () => void;
  onKeepCurrent: () => void;
}

export const SkinUnlockModal: React.FC<SkinUnlockModalProps> = ({
  skin,
  onEquip,
  onKeepCurrent,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241645]/55 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        className="relative w-full max-w-md bg-white rounded-3xl border-4 border-pink-300 shadow-[0_26px_70px_rgba(236,72,153,0.3)] p-6 text-center overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="skin-unlock-title"
      >
        <div className="text-xs font-extrabold text-pink-700 mb-1 flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4" />
          <span>New SillyCat Costume Unlocked!</span>
        </div>
        <h2 id="skin-unlock-title" className="font-display text-2xl font-bold text-[#241645]">
          {skin.name}
        </h2>
        <div className="text-sm font-bold text-purple-700 mb-4">{skin.title}</div>

        {/* Spinning Starburst Rays + Bouncing Skin */}
        <div className="relative mx-auto w-44 h-44 flex items-center justify-center my-2">
          <svg
            viewBox="0 0 200 200"
            className="animate-ray-spin absolute inset-0 w-full h-full opacity-80"
            aria-hidden="true"
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <polygon
                key={i}
                points="100,100 90,8 110,8"
                fill={i % 2 === 0 ? '#FDE047' : '#A5F3FC'}
                transform={`rotate(${i * 30} 100 100)`}
              />
            ))}
          </svg>
          <motion.div
            initial={{ scale: 0.4, rotate: -14 }}
            animate={{ scale: 1.08, rotate: [0, -5, 5, 0] }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative z-10 bg-white/95 rounded-full p-3 border-4 border-purple-300 shadow-lg"
          >
            <SillyCatAvatar skinId={skin.id} mood="happy" size="lg" />
          </motion.div>
        </div>

        <p className="text-sm font-bold text-slate-700 mt-3 mb-5">
          {skin.description}
        </p>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={onEquip}
            className="flex-1 min-h-[48px] rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-display font-bold text-base border-b-4 border-purple-900 hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-400"
          >
            Equip Now!
          </button>
          <button
            type="button"
            onClick={onKeepCurrent}
            className="flex-1 min-h-[48px] rounded-2xl bg-purple-100 text-purple-900 font-display font-bold text-base border-2 border-purple-200 hover:bg-purple-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-400"
          >
            Keep Current
          </button>
        </div>
      </motion.div>
    </div>
  );
};
