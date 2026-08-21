import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";

const crew = [
  {
    id: "spongebob",
    name: "SpongeBob",
    role: "Grill Master",
    line: "You HAVE to try the Krabby Patty!",
  },
  {
    id: "patrick",
    name: "Patrick",
    role: "Taste Tester",
    line: "I forgot what I ordered... so I ordered again.",
  },
  {
    id: "krabs",
    name: "Mr. Krabs",
    role: "The Boss",
    line: "Add fries. Your wallet won't even notice!",
  },
  {
    id: "squidward",
    name: "Squidward",
    role: "Cashier",
    line: "Please stop clicking me.",
  },
  {
    id: "gary",
    name: "Gary",
    role: "Quality Control",
    line: "Meow.",
  },
  {
    id: "puff",
    name: "Mrs. Puff",
    role: "Driving Instructor",
    line: "Please do NOT eat this while driving.",
  },
];

function SpongeBobArt() {
  return (
    <svg viewBox="0 0 240 300" className="h-full w-full overflow-visible" aria-hidden="true">
      <rect x="52" y="32" width="136" height="170" rx="20" fill="#f6df33" stroke="#756516" strokeWidth="6" />

      <circle cx="91" cy="92" r="29" fill="white" stroke="#756516" strokeWidth="4" />
      <circle cx="149" cy="92" r="29" fill="white" stroke="#756516" strokeWidth="4" />

      <circle cx="95" cy="95" r="10" fill="#34a7d5" />
      <circle cx="145" cy="95" r="10" fill="#34a7d5" />
      <circle cx="95" cy="95" r="4" fill="#111" />
      <circle cx="145" cy="95" r="4" fill="#111" />

      <path d="M118 100 Q126 117 114 127" fill="none" stroke="#806c1c" strokeWidth="4" strokeLinecap="round" />
      <path d="M80 148 Q120 179 160 147" fill="#812e2a" stroke="#715b1d" strokeWidth="4" />

      <rect x="102" y="146" width="15" height="20" fill="white" />
      <rect x="122" y="146" width="15" height="20" fill="white" />

      <circle cx="72" cy="61" r="6" fill="#b1a022" opacity=".48" />
      <circle cx="170" cy="63" r="5" fill="#b1a022" opacity=".45" />
      <circle cx="75" cy="152" r="7" fill="#b1a022" opacity=".4" />

      <rect x="52" y="200" width="136" height="28" fill="white" />
      <rect x="52" y="228" width="136" height="36" fill="#9b5c33" />

      <path d="M103 201 L120 221 L137 201Z" fill="#d5403c" />
      <path d="M103 221 L120 234 L137 221Z" fill="#d5403c" />

      <motion.path
        d="M52 214 Q28 220 18 244"
        fill="none"
        stroke="#f6df33"
        strokeWidth="13"
        strokeLinecap="round"
        animate={{ rotate: [0, -7, 8, -6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2.5 }}
        style={{ transformOrigin: "52px 214px" }}
      />

      <motion.path
        d="M188 214 Q212 220 222 244"
        fill="none"
        stroke="#f6df33"
        strokeWidth="13"
        strokeLinecap="round"
        animate={{ rotate: [0, 8, -7, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2.5 }}
        style={{ transformOrigin: "188px 214px" }}
      />
    </svg>
  );
}

function PatrickArt() {
  return (
    <svg viewBox="0 0 240 300" className="h-full w-full overflow-visible" aria-hidden="true">
      <path
        d="M120 18
           C135 54 142 79 145 97
           C174 113 191 144 188 177
           C185 216 156 239 120 239
           C83 239 55 217 52 177
           C49 143 67 113 95 97
           C99 77 106 52 120 18Z"
        fill="#f18aa0"
        stroke="#9d5268"
        strokeWidth="6"
      />

      <ellipse cx="92" cy="105" rx="21" ry="27" fill="white" />
      <ellipse cx="139" cy="105" rx="21" ry="27" fill="white" />
      <circle cx="96" cy="108" r="6" fill="#111" />
      <circle cx="135" cy="108" r="6" fill="#111" />

      <path d="M88 153 Q119 174 151 151" fill="#91313f" stroke="#9b5063" strokeWidth="4" />

      <path d="M67 230 L90 279 L120 264 L150 279 L174 230Z" fill="#6dc441" stroke="#456c2f" strokeWidth="5" />
      <path d="M80 244 Q95 233 109 247" fill="none" stroke="#ae69d7" strokeWidth="5" />
      <path d="M128 248 Q143 234 159 247" fill="none" stroke="#ae69d7" strokeWidth="5" />
    </svg>
  );
}

function KrabsArt() {
  return (
    <svg viewBox="0 0 240 300" className="h-full w-full overflow-visible" aria-hidden="true">
      <ellipse cx="120" cy="145" rx="70" ry="72" fill="#e5433f" stroke="#8b292b" strokeWidth="6" />

      <path d="M92 98 Q84 51 92 35" fill="none" stroke="#e5433f" strokeWidth="12" strokeLinecap="round" />
      <path d="M148 98 Q155 51 147 35" fill="none" stroke="#e5433f" strokeWidth="12" strokeLinecap="round" />

      <ellipse cx="88" cy="39" rx="17" ry="26" fill="#fff4d7" stroke="#8b292b" strokeWidth="4" />
      <ellipse cx="152" cy="39" rx="17" ry="26" fill="#fff4d7" stroke="#8b292b" strokeWidth="4" />

      <circle cx="91" cy="42" r="6" fill="#111" />
      <circle cx="149" cy="42" r="6" fill="#111" />

      <path d="M84 160 Q120 183 157 160" fill="none" stroke="#68272a" strokeWidth="6" strokeLinecap="round" />

      <rect x="72" y="205" width="96" height="54" rx="14" fill="#67a8d4" />
      <rect x="72" y="236" width="96" height="23" fill="#5f3a25" />

      <path d="M60 142 Q27 131 20 106" fill="none" stroke="#e5433f" strokeWidth="16" strokeLinecap="round" />
      <path d="M180 142 Q212 131 220 105" fill="none" stroke="#e5433f" strokeWidth="16" strokeLinecap="round" />

      <motion.path
        d="M16 96 Q4 81 18 68 Q36 76 36 93Z"
        fill="#e5433f"
        stroke="#8b292b"
        strokeWidth="5"
        animate={{ rotate: [0, -8, 7, 0] }}
        transition={{ duration: 2.4, repeat: Infinity }}
        style={{ transformOrigin: "28px 88px" }}
      />

      <motion.path
        d="M224 95 Q237 80 223 67 Q205 75 205 92Z"
        fill="#e5433f"
        stroke="#8b292b"
        strokeWidth="5"
        animate={{ rotate: [0, 8, -7, 0] }}
        transition={{ duration: 2.4, repeat: Infinity }}
        style={{ transformOrigin: "212px 88px" }}
      />
    </svg>
  );
}

function SquidwardArt() {
  return (
    <svg viewBox="0 0 240 300" className="h-full w-full overflow-visible" aria-hidden="true">
      <ellipse cx="120" cy="100" rx="64" ry="78" fill="#82c7c5" stroke="#416f73" strokeWidth="6" />

      <ellipse cx="93" cy="84" rx="23" ry="30" fill="#fff3c9" />
      <ellipse cx="147" cy="84" rx="23" ry="30" fill="#fff3c9" />

      <circle cx="99" cy="87" r="6" fill="#8d3a2e" />
      <circle cx="141" cy="87" r="6" fill="#8d3a2e" />

      <path d="M117 91 Q138 118 119 153 Q103 121 117 91Z" fill="#6fb0af" stroke="#416f73" strokeWidth="5" />
      <path d="M88 169 Q120 157 152 169" fill="none" stroke="#3e6063" strokeWidth="7" strokeLinecap="round" />

      <rect x="72" y="193" width="96" height="62" rx="24" fill="#a5683b" />

      <path d="M83 253 Q60 275 52 292" stroke="#72b9b8" strokeWidth="14" strokeLinecap="round" />
      <path d="M103 252 Q92 278 87 295" stroke="#72b9b8" strokeWidth="14" strokeLinecap="round" />
      <path d="M137 252 Q148 278 153 295" stroke="#72b9b8" strokeWidth="14" strokeLinecap="round" />
      <path d="M157 253 Q180 275 188 292" stroke="#72b9b8" strokeWidth="14" strokeLinecap="round" />
    </svg>
  );
}

function GaryArt() {
  return (
    <svg viewBox="0 0 240 300" className="h-full w-full overflow-visible" aria-hidden="true">
      <path
        d="M54 190 Q50 131 94 113 Q140 95 173 126 Q197 148 185 193 Q170 226 119 229 Q73 229 54 190Z"
        fill="#72cfd4"
        stroke="#365d63"
        strokeWidth="6"
      />

      <circle cx="150" cy="174" r="49" fill="#e688a5" stroke="#7c4654" strokeWidth="6" />
      <path d="M150 141 Q179 164 150 196 Q121 166 150 141Z" fill="#a66fd2" opacity=".9" />

      <path d="M93 120 L88 55" stroke="#72cfd4" strokeWidth="13" strokeLinecap="round" />
      <path d="M133 119 L139 53" stroke="#72cfd4" strokeWidth="13" strokeLinecap="round" />

      <circle cx="86" cy="48" r="21" fill="#f7df3e" stroke="#365d63" strokeWidth="5" />
      <circle cx="142" cy="47" r="21" fill="#f7df3e" stroke="#365d63" strokeWidth="5" />

      <circle cx="87" cy="48" r="8" fill="#e74735" />
      <circle cx="141" cy="47" r="8" fill="#e74735" />

      <path d="M83 174 Q110 187 137 174" fill="none" stroke="#406266" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function PuffArt() {
  return (
    <svg viewBox="0 0 240 300" className="h-full w-full overflow-visible" aria-hidden="true">
      <motion.g
        animate={{ scale: [1, 1.035, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
        style={{ transformOrigin: "120px 150px" }}
      >
        <ellipse cx="120" cy="140" rx="78" ry="84" fill="#f0c1ae" stroke="#b98579" strokeWidth="6" />

        <circle cx="91" cy="110" r="24" fill="white" />
        <circle cx="149" cy="110" r="24" fill="white" />
        <circle cx="96" cy="113" r="6" fill="#111" />
        <circle cx="144" cy="113" r="6" fill="#111" />

        <path d="M88 161 Q120 179 153 160" fill="none" stroke="#9c6e67" strokeWidth="6" strokeLinecap="round" />

        <rect x="71" y="197" width="98" height="53" rx="20" fill="#5d86c3" />
        <path d="M101 198 L120 218 L139 198Z" fill="#e34d4f" />
      </motion.g>
    </svg>
  );
}

function CharacterArt({ id }) {
  if (id === "spongebob") return <SpongeBobArt />;
  if (id === "patrick") return <PatrickArt />;
  if (id === "krabs") return <KrabsArt />;
  if (id === "squidward") return <SquidwardArt />;
  if (id === "gary") return <GaryArt />;
  return <PuffArt />;
}

export default function Crew() {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="crew"
      data-scene
      className="relative overflow-hidden bg-[#0798bd] px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(255,255,255,0.16),transparent_30%),radial-gradient(circle_at_80%_70%,rgba(255,221,74,0.13),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <p className="text-[0.68rem] font-black uppercase tracking-[0.3em] text-yellow-200 sm:text-sm">
          Bikini Bottom Staff
        </p>

        <h2 className="mt-4 max-w-5xl text-[clamp(3.4rem,8vw,7.4rem)] font-black uppercase leading-[0.8] tracking-[-0.05em]">
          Meet The
          <span className="block text-yellow-300">Crew.</span>
        </h2>

        <p className="mt-6 max-w-2xl text-base font-bold text-white/75 sm:text-xl">
          Tap anybody. Every character has their own reaction.
        </p>

        <div className="mt-12 grid auto-rows-fr gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {crew.map((character, index) => (
            <motion.button
              key={character.id}
              type="button"
              onClick={() => setSelected(character)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{
                y: -7,
                rotate: index % 2 === 0 ? -0.7 : 0.7,
              }}
              whileTap={{ scale: 0.97 }}
              className="group grid h-full min-h-[390px] grid-rows-[1fr_auto] overflow-hidden rounded-[2rem] border-4 border-[#54341f] bg-[#f5dfa4] p-4 text-[#432b20] shadow-[0_8px_0_#704427] sm:min-h-[430px] sm:rounded-[2.2rem] sm:p-5"
            >
              <div className="relative flex min-h-0 items-center justify-center overflow-hidden rounded-[1.5rem] bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.75),rgba(255,255,255,0.08)_55%,transparent_75%)]">
                <motion.div
                  animate={
                    character.id === "gary"
                      ? { x: [-4, 5, -4] }
                      : character.id === "squidward"
                        ? { y: [0, -4, 0], rotate: [-0.6, 0.6, -0.6] }
                        : { y: [0, -7, 0] }
                  }
                  transition={{
                    duration: 3 + index * 0.15,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="h-[245px] w-full max-w-[245px] sm:h-[275px] sm:max-w-[270px]"
                >
                  <CharacterArt id={character.id} />
                </motion.div>
              </div>

              <div className="pt-5 text-left">
                <p className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-[#db438f] sm:text-xs">
                  {character.role}
                </p>

                <h3 className="mt-1 text-xl font-black uppercase sm:text-2xl">
                  {character.name}
                </h3>

                <p className="mt-2 text-sm font-bold text-[#654737]/65">
                  Tap to interact.
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {selected && (
            <>
              <motion.button
                type="button"
                aria-label="Close character interaction"
                onClick={() => setSelected(null)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[158] bg-[#082832]/35 backdrop-blur-[2px]"
              />

              <motion.div
                initial={{ opacity: 0, y: 45, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 160, damping: 18 }}
                className="fixed inset-x-3 bottom-3 z-[160] mx-auto max-w-xl overflow-hidden rounded-[1.8rem] border-4 border-[#54341f] bg-[#fff0b6] p-4 text-[#432b20] shadow-[0_10px_0_#7a4929] sm:inset-x-4 sm:bottom-5 sm:rounded-[2rem] sm:p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden sm:h-24 sm:w-24">
                    <CharacterArt id={selected.id} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-[#d53d88] sm:text-xs">
                      {selected.name}
                    </p>

                    <p className="mt-2 text-base font-black leading-snug sm:text-lg">
                      “{selected.line}”
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#432b20] text-yellow-200"
                    aria-label="Close"
                  >
                    <X size={18} />
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
