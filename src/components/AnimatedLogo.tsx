import { motion } from 'framer-motion';

export function AnimatedLogo({ size = 40 }: { size?: number }) {
  return (
    <motion.div
      className="relative flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45 }}
      aria-hidden="true"
    >
      <motion.div
        className="absolute inset-0 rounded-xl bg-gradient-to-tr from-blue-600/35 via-cyan-400/30 to-teal-400/35 blur-md"
        animate={{ opacity: [0.55, 0.95, 0.55], scale: [0.96, 1.06, 0.96] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <svg
        viewBox="0 0 64 64"
        className="relative w-full h-full drop-shadow"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="jsLogoGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3B82F6" />
            <stop offset="0.55" stopColor="#22D3EE" />
            <stop offset="1" stopColor="#14B8A6" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="56" height="56" rx="16" fill="#070D1F" stroke="url(#jsLogoGrad)" strokeWidth="2.5" />
        <motion.path
          d="M32 14L47 22.5V35.5C47 43.2 40.3 49.4 32 52C23.7 49.4 17 43.2 17 35.5V22.5L32 14Z"
          stroke="url(#jsLogoGrad)"
          strokeWidth="2.4"
          fill="rgba(34, 211, 238, 0.08)"
          initial={{ opacity: 0.35 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        <circle cx="32" cy="28" r="4.5" fill="#22D3EE" />
        <path
          d="M23.5 41C25.2 37.3 28.4 35.5 32 35.5C35.6 35.5 38.8 37.3 40.5 41"
          stroke="#E2E8F0"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}
