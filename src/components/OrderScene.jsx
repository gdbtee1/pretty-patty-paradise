import { AnimatePresence, motion } from "framer-motion";
import { Check, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";

function Squidward() {
  return (
    <svg viewBox="0 0 260 320" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="squidSkin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a8ddd8" />
          <stop offset="100%" stopColor="#5ba2a2" />
        </linearGradient>

        <filter id="squidDepth">
          <feDropShadow
            dx="0"
            dy="10"
            stdDeviation="6"
            floodColor="#173d44"
            floodOpacity=".28"
          />
        </filter>
      </defs>

      <g filter="url(#squidDepth)">
        <ellipse
          cx="130"
          cy="106"
          rx="72"
          ry="82"
          fill="url(#squidSkin)"
          stroke="#356d70"
          strokeWidth="6"
        />

        <path
          d="M79 67 Q97 57 113 66"
          fill="none"
          stroke="#356d70"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M147 66 Q164 56 181 68"
          fill="none"
          stroke="#356d70"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <ellipse cx="99" cy="91" rx="24" ry="30" fill="#fff8d4" />
        <ellipse cx="161" cy="91" rx="24" ry="30" fill="#fff8d4" />

        <circle cx="106" cy="95" r="7" fill="#713a2c" />
        <circle cx="154" cy="95" r="7" fill="#713a2c" />

        <path
          d="M128 98 Q145 124 128 155 Q113 127 128 98Z"
          fill="#78bdbc"
          stroke="#356d70"
          strokeWidth="5"
        />

        <path
          d="M94 174 Q130 160 166 174"
          fill="none"
          stroke="#3e5f62"
          strokeWidth="7"
          strokeLinecap="round"
        />

        <rect
          x="72"
          y="195"
          width="116"
          height="78"
          rx="30"
          fill="#a86636"
          stroke="#63381f"
          strokeWidth="6"
        />
      </g>

      <motion.g
        animate={{ rotate: [0, -5, 5, -5, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "70px 245px" }}
      >
        <path
          d="M82 247 Q53 262 42 292"
          fill="none"
          stroke="#73b9b7"
          strokeWidth="17"
          strokeLinecap="round"
        />
      </motion.g>

      <motion.g
        animate={{ rotate: [0, 5, -5, 5, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.4,
        }}
        style={{ transformOrigin: "188px 245px" }}
      >
        <path
          d="M178 247 Q207 261 218 292"
          fill="none"
          stroke="#73b9b7"
          strokeWidth="17"
          strokeLinecap="round"
        />
      </motion.g>
    </svg>
  );
}

function SpongeBobKitchen() {
  return (
    <svg viewBox="0 0 230 260" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="sbKitchenYellow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff360" />
          <stop offset="100%" stopColor="#dfc52a" />
        </linearGradient>
      </defs>

      <rect
        x="46"
        y="38"
        width="138"
        height="164"
        rx="18"
        fill="url(#sbKitchenYellow)"
        stroke="#7e6c1d"
        strokeWidth="6"
      />

      <circle cx="86" cy="93" r="25" fill="white" />
      <circle cx="143" cy="93" r="25" fill="white" />

      <circle cx="91" cy="95" r="8" fill="#2f9ed0" />
      <circle cx="138" cy="95" r="8" fill="#2f9ed0" />

      <circle cx="91" cy="95" r="4" fill="#111" />
      <circle cx="138" cy="95" r="4" fill="#111" />

      <path
        d="M79 143 Q114 171 151 142"
        fill="#8b2d29"
        stroke="#725c20"
        strokeWidth="4"
      />

      <rect x="96" y="142" width="15" height="18" fill="white" />
      <rect x="116" y="142" width="15" height="18" fill="white" />

      <motion.g
        animate={{ rotate: [0, -18, 15, -16, 0] }}
        transition={{
          duration: 1.6,
          repeat: Infinity,
          repeatDelay: 3,
        }}
        style={{ transformOrigin: "180px 155px" }}
      >
        <path
          d="M173 158 Q198 143 208 121"
          fill="none"
          stroke="#e8d02f"
          strokeWidth="13"
          strokeLinecap="round"
        />
        <circle cx="209" cy="118" r="9" fill="#e8d02f" />
      </motion.g>
    </svg>
  );
}

export default function OrderScene({
  open,
  item,
  onClose,
  onAddToOrder,
}) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (!open) {
      setStage(0);
      return;
    }

    setStage(0);

    const first = setTimeout(() => setStage(1), 900);
    const second = setTimeout(() => setStage(2), 2100);
    const third = setTimeout(() => setStage(3), 3300);

    return () => {
      clearTimeout(first);
      clearTimeout(second);
      clearTimeout(third);
    };
  }, [open, item]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] overflow-y-auto bg-[#0a92b7]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#a8f5ff_0%,#45cee3_34%,#0c8ab0_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-[28%] bg-[#e5ca72]" />

          <button
            type="button"
            onClick={onClose}
            className="fixed right-5 top-5 z-[250] flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#57331d] bg-yellow-200 text-[#57331d]"
            aria-label="Close order scene"
          >
            <X size={26} strokeWidth={3} />
          </button>

          <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs font-black uppercase tracking-[0.3em] text-yellow-200 sm:text-sm"
              >
                Krusty Krab Order Window
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mt-3 text-4xl font-black uppercase leading-[0.9] sm:text-6xl"
              >
                Squidward Has
                <span className="block text-yellow-300">Your Order.</span>
              </motion.h2>
            </div>

            <div className="relative mt-10 grid flex-1 gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              {/* CASHIER BOAT */}
              <div className="relative min-h-[540px] overflow-hidden rounded-[2.3rem] border-4 border-[#60381f] bg-[#c9824c] shadow-[0_12px_0_#73431f]">
                <div className="absolute inset-x-0 top-0 h-24 bg-[#dfaa6c]" />

                <div className="absolute left-1/2 top-8 h-8 w-40 -translate-x-1/2 rounded-full bg-[#744329]" />

                <div className="absolute bottom-0 left-1/2 h-[48%] w-[88%] -translate-x-1/2 rounded-t-[4rem] border-4 border-[#58321d] bg-[#8e542f]" />

                <motion.div
                  initial={{ y: 160 }}
                  animate={{ y: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 80,
                    damping: 14,
                  }}
                  className="absolute bottom-[17%] left-1/2 h-[315px] w-[260px] -translate-x-1/2"
                >
                  <motion.div
                    animate={
                      stage >= 2
                        ? {
                            rotateY: [0, 0, 35, 35, 0],
                            x: [0, 0, 25, 25, 0],
                          }
                        : {}
                    }
                    transition={{
                      duration: 2.3,
                      ease: "easeInOut",
                    }}
                    className="h-full w-full"
                  >
                    <Squidward />
                  </motion.div>
                </motion.div>

                {/* TICKET */}
                <motion.div
                  initial={{ opacity: 0, y: -100, rotate: -8 }}
                  animate={
                    stage < 2
                      ? {
                          opacity: 1,
                          y: 0,
                          rotate: 0,
                        }
                      : {
                          opacity: 0,
                          x: 360,
                          y: 45,
                          rotate: 13,
                          scale: 0.7,
                        }
                  }
                  transition={{
                    duration: stage < 2 ? 0.7 : 1.1,
                    type: stage < 2 ? "spring" : "tween",
                  }}
                  className="absolute left-5 top-5 z-30 w-[210px] rounded-2xl border-4 border-[#663b22] bg-[#fff1b7] p-4 text-[#4b2c1d] shadow-[0_6px_0_#a16538]"
                >
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#d8448f]">
                    Ticket #PPP
                  </p>

                  <p className="mt-2 text-lg font-black uppercase leading-tight">
                    {item?.name || "Pretty Patty"}
                  </p>

                  <p className="mt-2 text-xs font-bold text-[#674637]/70">
                    Send to kitchen.
                  </p>
                </motion.div>

                <AnimatePresence>
                  {stage === 1 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute right-8 top-[32%] rounded-full bg-yellow-300 px-4 py-2 text-xs font-black uppercase text-[#493020]"
                    >
                      Another order...
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* KITCHEN */}
              <div className="grid gap-5">
                <div className="relative overflow-hidden rounded-[2.3rem] border-4 border-[#60381f] bg-[#f5e2a0] p-5 text-[#472d20] sm:p-7">
                  <div className="absolute inset-x-0 top-0 h-14 bg-[#c9824c]" />

                  <div className="relative mt-8 grid gap-4 sm:grid-cols-[0.82fr_1.18fr] sm:items-center">
                    <div className="relative mx-auto h-[250px] w-[220px] overflow-hidden rounded-[2rem] border-4 border-[#58321d] bg-[#6fcad6]">
                      <motion.div
                        animate={
                          stage >= 2
                            ? {
                                x: [0, -4, 5, 0],
                                y: [0, -8, -5, 0],
                                scale: [1, 1.05, 1.05, 1],
                              }
                            : {}
                        }
                        transition={{
                          duration: 1.8,
                          ease: "easeInOut",
                        }}
                        className="absolute bottom-[-8%] left-1/2 h-[240px] w-[210px] -translate-x-1/2"
                      >
                        <SpongeBobKitchen />
                      </motion.div>
                    </div>

                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.25em] text-[#d8448f]">
                        Kitchen Window
                      </p>

                      <h3 className="mt-2 text-3xl font-black uppercase sm:text-4xl">
                        SpongeBob's On It.
                      </h3>

                      <p className="mt-3 font-bold leading-relaxed text-[#684938]/70">
                        Your order ticket travels from Squidward's boat straight
                        into the kitchen.
                      </p>
                    </div>
                  </div>

                  <AnimatePresence>
                    {stage >= 3 && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 15 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-[#4b3022] px-4 py-4 text-sm font-black uppercase text-yellow-300"
                      >
                        <Check size={18} strokeWidth={4} />
                        Order Sent To Kitchen
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  animate={{
                    opacity: stage >= 3 ? 1 : 0.45,
                    y: stage >= 3 ? 0 : 15,
                  }}
                  className="rounded-[2rem] border-4 border-[#5f3620] bg-[#3b2922] p-5 text-white sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-300 text-[#3b2922]">
                      <ShoppingBag size={22} />
                    </div>

                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">
                        Selected
                      </p>

                      <p className="font-black uppercase">
                        {item?.name || "Pretty Patty"}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={stage < 3}
                    onClick={() => {
                      onAddToOrder?.(item);
                      onClose?.();
                    }}
                    className={`mt-5 flex w-full items-center justify-center gap-2 rounded-full border-2 px-5 py-4 font-black uppercase transition ${
                      stage >= 3
                        ? "border-[#8c4c24] bg-yellow-300 text-[#40291d] shadow-[0_6px_0_#965226] active:translate-y-1 active:shadow-[0_2px_0_#965226]"
                        : "cursor-wait border-white/10 bg-white/10 text-white/35"
                    }`}
                  >
                    <Check size={19} strokeWidth={3} />

                    {stage >= 3 ? "Add To Order" : "Sending Order..."}
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
