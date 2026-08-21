import { AnimatePresence, motion } from "framer-motion";
import { Eye, LockKeyhole, Sparkles, X } from "lucide-react";
import { useState } from "react";

function PlanktonCharacter() {
  return (
    <svg
      viewBox="0 0 180 280"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="planktonGreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b9e95c" />
          <stop offset="100%" stopColor="#579833" />
        </linearGradient>
      </defs>

      <path
        d="M89 50
           C58 50 41 83 42 137
           C43 200 59 236 90 238
           C123 237 139 201 138 138
           C137 82 121 50 89 50Z"
        fill="url(#planktonGreen)"
        stroke="#294f26"
        strokeWidth="6"
      />

      <path
        d="M71 49 Q58 15 35 4"
        fill="none"
        stroke="#477e34"
        strokeWidth="6"
        strokeLinecap="round"
      />

      <path
        d="M108 49 Q119 15 145 3"
        fill="none"
        stroke="#477e34"
        strokeWidth="6"
        strokeLinecap="round"
      />

      <ellipse
        cx="90"
        cy="119"
        rx="34"
        ry="43"
        fill="#ffe749"
        stroke="#2e5a29"
        strokeWidth="5"
      />

      <ellipse cx="90" cy="120" rx="13" ry="26" fill="#e44537" />
      <ellipse cx="90" cy="120" rx="5" ry="17" fill="#111" />

      <path
        d="M60 174 Q90 193 121 173"
        fill="none"
        stroke="#31582c"
        strokeWidth="6"
        strokeLinecap="round"
      />

      <motion.path
        d="M46 139 Q19 145 9 167"
        fill="none"
        stroke="#67a844"
        strokeWidth="9"
        strokeLinecap="round"
        animate={{ rotate: [-4, 8, -4] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        style={{ transformOrigin: "46px 139px" }}
      />

      <motion.path
        d="M135 139 Q162 144 173 165"
        fill="none"
        stroke="#67a844"
        strokeWidth="9"
        strokeLinecap="round"
        animate={{ rotate: [4, -8, 4] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        style={{ transformOrigin: "135px 139px" }}
      />
    </svg>
  );
}

const secretItems = [
  {
    name: "The Chum Bucket Stack",
    description:
      "A ridiculous secret-menu stack that looks like Plankton finally got the formula.",
  },
  {
    name: "Atomic Pretty Patty",
    description:
      "Wild color, sauce, crunch, and enough chaos to get banned from Bikini Bottom.",
  },
  {
    name: "Jellyfish Jam Melt",
    description:
      "Sweet heat, melty cheese, and a neon Paradise-style finish.",
  },
];

export default function SecretMenu() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <section
      id="secret"
      data-scene
      className="relative overflow-hidden bg-[#02050d] px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(81,255,95,0.14),transparent_32%),radial-gradient(circle_at_15%_70%,rgba(50,172,255,0.1),transparent_28%)]" />

      <motion.div
        animate={{ opacity: [0.14, 0.34, 0.14] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-400/10 blur-[100px] sm:h-[520px] sm:w-[520px]"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <div className="flex items-center gap-2 text-green-400">
            <LockKeyhole size={18} />

            <p className="text-[0.68rem] font-black uppercase tracking-[0.3em] sm:text-sm">
              Plankton Classified
            </p>
          </div>

          <h2 className="mt-5 text-[clamp(3.3rem,8vw,7.5rem)] font-black uppercase leading-[0.8] tracking-[-0.05em]">
            You Weren't
            <span className="block text-green-400">
              Supposed To
            </span>
            <span className="block">
              Find This.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-base font-bold text-white/55 sm:text-xl">
            Something is moving around down here.
          </p>
        </div>

        <div className="relative mt-12 min-h-[430px] overflow-hidden rounded-[2rem] border-2 border-green-300/15 bg-[#07120c] sm:mt-16 sm:min-h-[480px] sm:rounded-[2.5rem]">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute left-[7%] top-[15%] h-24 w-24 rounded-[40%] border-8 border-green-400/20 sm:h-28 sm:w-28" />
            <div className="absolute right-[11%] top-[28%] h-14 w-14 rounded-full border-4 border-cyan-400/20 sm:h-16 sm:w-16" />
          </div>

          {!unlocked && (
            <>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Eye size={34} className="mx-auto text-green-400/60" />

                  <p className="mt-3 text-[0.67rem] font-black uppercase tracking-[0.3em] text-white/35 sm:text-xs">
                    Catch Plankton
                  </p>
                </div>
              </div>

              <motion.button
                type="button"
                onClick={() => setUnlocked(true)}
                animate={{
                  left: ["4%", "64%", "18%", "72%", "35%", "4%"],
                  bottom: ["7%", "16%", "9%", "22%", "12%", "7%"],
                  rotate: [-5, 7, -4, 8, -2, -5],
                }}
                transition={{
                  duration: 10.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.92 }}
                className="absolute z-20 h-32 w-24 cursor-pointer sm:h-40 sm:w-28"
                aria-label="Catch Plankton"
              >
                <PlanktonCharacter />
              </motion.button>
            </>
          )}

          <AnimatePresence>
            {unlocked && (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 100, damping: 14 }}
                className="relative z-10 p-4 sm:p-8 lg:p-10"
              >
                <motion.div
                  initial={{ y: -18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-green-400">
                      <Sparkles size={17} />

                      <span className="text-[0.66rem] font-black uppercase tracking-[0.3em] sm:text-xs">
                        Access Granted
                      </span>
                    </div>

                    <h3 className="mt-2 text-3xl font-black uppercase sm:text-5xl">
                      Secret Menu Unlocked.
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setUnlocked(false)}
                    className="flex h-10 w-10 items-center justify-center self-start rounded-full border-2 border-green-400/30 bg-green-400/10 text-green-300"
                    aria-label="Lock secret menu"
                  >
                    <X size={18} />
                  </button>
                </motion.div>

                <div className="mt-7 grid auto-rows-fr gap-4 lg:grid-cols-3">
                  {secretItems.map((item, index) => (
                    <motion.article
                      key={item.name}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.12 }}
                      whileHover={{ y: -6, rotate: index === 1 ? 0.8 : -0.8 }}
                      className="grid h-full min-h-[410px] grid-rows-[190px_1fr_auto] rounded-[1.8rem] border-2 border-green-300/20 bg-green-300/[0.06] p-4 sm:min-h-[430px] sm:rounded-[2rem] sm:p-5"
                    >
                      <div className="relative flex h-full items-center justify-center overflow-hidden rounded-[1.4rem] bg-[radial-gradient(circle_at_center,rgba(86,255,112,0.28),rgba(20,56,26,0.25))]">
                        <motion.div
                          animate={{ y: [0, -7, 0], rotate: [-2, 2, -2] }}
                          transition={{ duration: 3.5 + index, repeat: Infinity }}
                          className="flex w-40 flex-col items-center sm:w-44"
                        >
                          <div className="h-12 w-full rounded-t-[55%] border-4 border-green-950 bg-green-400 sm:h-14" />
                          <div className="-mt-1 h-5 w-[88%] rounded-full bg-purple-500" />
                          <div className="-mt-1 h-7 w-[82%] rounded-full bg-red-500" />
                          <div className="-mt-1 h-10 w-[88%] rounded-[45%] bg-[#5e3423]" />
                          <div className="-mt-1 h-8 w-full rounded-b-[55%] border-4 border-green-950 bg-green-500" />
                        </motion.div>
                      </div>

                      <div className="py-5">
                        <p className="text-[0.66rem] font-black uppercase tracking-[0.2em] text-green-400 sm:text-xs">
                          Classified #{index + 1}
                        </p>

                        <h4 className="mt-2 text-xl font-black uppercase">
                          {item.name}
                        </h4>

                        <p className="mt-3 text-sm font-bold leading-relaxed text-white/50">
                          {item.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        className="rounded-full border-2 border-green-400/30 bg-green-400/10 px-5 py-3 text-sm font-black uppercase text-green-300 transition hover:bg-green-400 hover:text-[#07120c]"
                      >
                        Steal This Patty
                      </button>
                    </motion.article>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
