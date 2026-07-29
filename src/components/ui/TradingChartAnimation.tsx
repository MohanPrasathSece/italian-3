import { motion } from "framer-motion";

export function TradingChartAnimation() {
  return (
    <div className="relative w-full h-48 bg-primary/5 rounded-xl border border-primary/10 overflow-hidden flex items-end justify-between px-4 pb-4 pt-10">
      {/* Grid lines */}
      <div className="absolute inset-0 flex flex-col justify-between py-6 px-4 pointer-events-none opacity-20">
        <div className="border-b border-primary/30 w-full"></div>
        <div className="border-b border-primary/30 w-full"></div>
        <div className="border-b border-primary/30 w-full"></div>
      </div>
      
      {/* Animated Bars */}
      {[40, 65, 45, 80, 55, 95, 75, 120].map((height, i) => (
        <motion.div
          key={i}
          className="w-1/12 bg-gradient-to-t from-primary/80 to-primary rounded-t-sm"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: `${height}%`, opacity: 1 }}
          transition={{
            duration: 0.8,
            delay: i * 0.1,
            ease: "easeOut",
          }}
        />
      ))}
      
      {/* Animated Line Chart Overlay */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
        <motion.path
          d="M 0 150 Q 50 120 100 130 T 200 90 T 300 110 T 400 40"
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
