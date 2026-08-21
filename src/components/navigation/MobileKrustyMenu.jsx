import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

function SquidwardCashier() {
  return (
    <svg
      viewBox="0 0 240 260"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <ellipse
        cx="120"
        cy="80"
        rx="58"
        ry="70"
        fill="#82c7c5"
        stroke="#416f73"
        strokeWidth="6"
      />

      <ellipse cx="95" cy="65" rx="22" ry="28" fill="#fff3c9" />
      <ellipse cx="145" cy="65" rx="22" ry="28" fill="#fff3c9" />

      <circle cx="100" cy="70" r="6" fill="#8d3a2e" />
      <circle cx="140" cy="70" r="6" fill="#8d3a2e" />

      <path
        d="M118 70 Q139 99 119 137 Q102 102 118 70Z"
        fill="#6fb0af"
        stroke="#416f73"
        strokeWidth="5"
      />

      <path
        d="M91 145 Q120 135 149 145"
        fill="none"
        stroke="#3e6063"
        strokeWidth="7"
        strokeLinecap="round"
      />

      <rect
        x="76"
        y="164"
        width="88"
        height="62"
        rx="24"
        fill="#a5683b"
      />

      <motion.g
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      >
        <path
          d="M38 207 Q120 174 202 207 L190 244 H50Z"
          fill="#9e744f"
          stroke="#523522"
          strokeWidth="6"
        />

        <path
          d="M62 205 Q120 187 178 205"
          fill="none"
          stroke="#d9b67d"
          strokeWidth="5"
        />
      </motion.g>
    </svg>
  );
}

const navItems = [
  ["Menu", "menu"],
  ["Build A Patty", "build"],
  ["Crew", "crew"],
  ["Secret Menu", "secret"],
  ["Order Now", "order"],
];

export default function MobileKrustyMenu({ open, onClose }) {
  const goTo = (target) => {
    onClose();

    setTimeout(() => {
      document
        .getElementById(target)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 180);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] overflow-hidden bg-[#087fa9]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(166,244,255,0.6),transparent_34%),linear-gradient(to_bottom,#18add0,#087fa9)]" />

          {Array.from({ length: 12 }).map((_, index) => (
            <motion.span
              key={index}
              className="absolute bottom-[-20px] rounded-full border border-white/40"
              style={{
                left: `${8 + ((index * 17) % 84)}%`,
                width: 8 + (index % 4) * 5,
                height: 8 + (index % 4) * 5,
              }}
              animate={{ y: [0, -850], opacity: [0, 0.7, 0] }}
              transition={{
                duration: 7 + (index % 5),
                delay: index * 0.25,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}

          <div className="relative z-10 flex min-h-full flex-col">
            <div className="flex items-center justify-between px-4 py-4 sm:px-6">
              <div>
                <span className="block text-lg font-black uppercase tracking-[-0.03em] text-white">
                  Pretty Patty
                </span>

                <span className="block text-[0.6rem] font-black uppercase tracking-[0.28em] text-yellow-300">
                  Paradise
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/40 bg-white/10 text-white backdrop-blur-md"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>

            <div className="relative mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-3 pt-2 sm:px-6">
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.08 }}
                className="relative z-20 rounded-[2rem] border-4 border-[#583823] bg-[#f2dda0] p-4 shadow-[0_8px_0_#70482a]"
              >
                <p className="text-center text-[0.62rem] font-black uppercase tracking-[0.3em] text-[#d13d86]">
                  Order Board
                </p>

                <div className="mt-3 grid gap-2">
                  {navItems.map(([label, target], index) => (
                    <motion.button
                      key={target}
                      type="button"
                      onClick={() => goTo(target)}
                      initial={{ x: -22, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.1 + index * 0.06 }}
                      whileTap={{ scale: 0.97 }}
                      className={`rounded-[1.1rem] border-2 border-[#62402b] px-4 py-3.5 text-left text-sm font-black uppercase ${
                        target === "order"
                          ? "bg-yellow-300 text-[#422b20]"
                          : "bg-[#fff2c3] text-[#422b20]"
                      }`}
                    >
                      <span className="flex items-center justify-between gap-3">
                        {label}
                        <span className="text-[#d13d86]">→</span>
                      </span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              <div className="relative mt-auto flex min-h-[290px] items-end justify-center">
                <motion.div
                  animate={{
                    y: [0, -6, 0],
                    rotate: [-0.5, 0.5, -0.5],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-0 h-[270px] w-[245px]"
                >
                  <SquidwardCashier />
                </motion.div>

                <motion.div
                  animate={{ rotate: [-2, 2, -2] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-5 right-[5%] rounded-[1.2rem] border-2 border-[#704329] bg-white px-3 py-2 text-[#432b20] shadow-[0_5px_0_#704329]"
                >
                  <p className="text-[9px] font-black uppercase tracking-[0.15em] text-[#d13d86]">
                    Squidward Says
                  </p>
                  <p className="mt-1 max-w-[105px] text-xs font-black leading-tight">
                    Pick something already.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
