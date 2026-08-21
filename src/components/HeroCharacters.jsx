import { motion } from "framer-motion";

function SpongeBobFace() {
  return (
    <svg
      viewBox="0 0 220 260"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sbYellow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff26b" />
          <stop offset="55%" stopColor="#f7de32" />
          <stop offset="100%" stopColor="#d9bd1e" />
        </linearGradient>
      </defs>

      <path
        d="M46 38 Q43 24 58 25 L162 25 Q177 24 174 39 L176 180 Q177 196 160 196 L60 196 Q43 196 45 180 Z"
        fill="url(#sbYellow)"
        stroke="#7f6e1a"
        strokeWidth="5"
      />

      <circle cx="77" cy="82" r="23" fill="white" stroke="#665a18" strokeWidth="4" />
      <circle cx="139" cy="82" r="23" fill="white" stroke="#665a18" strokeWidth="4" />

      <circle cx="83" cy="84" r="9" fill="#37a9d6" />
      <circle cx="133" cy="84" r="9" fill="#37a9d6" />
      <circle cx="83" cy="84" r="4" fill="#111" />
      <circle cx="133" cy="84" r="4" fill="#111" />

      <path
        d="M103 89 Q108 104 97 111"
        fill="none"
        stroke="#826f1a"
        strokeWidth="4"
        strokeLinecap="round"
      />

      <path
        d="M72 129 Q109 161 150 128"
        fill="#7c2d24"
        stroke="#6f4d18"
        strokeWidth="4"
      />

      <rect x="91" y="128" width="15" height="18" rx="2" fill="white" />
      <rect x="110" y="128" width="15" height="18" rx="2" fill="white" />

      <motion.g
        animate={{ rotate: [0, -14, 10, -12, 0] }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          repeatDelay: 2.8,
        }}
        style={{ transformOrigin: "176px 150px" }}
      >
        <path
          d="M166 154 Q191 140 200 119"
          fill="none"
          stroke="#f3dc30"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <circle
          cx="201"
          cy="116"
          r="10"
          fill="#f3dc30"
          stroke="#7c6c1b"
          strokeWidth="3"
        />
      </motion.g>
    </svg>
  );
}

function PatrickFace() {
  return (
    <svg
      viewBox="0 0 220 260"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="patrickPink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff9fb3" />
          <stop offset="60%" stopColor="#f47f97" />
          <stop offset="100%" stopColor="#d96682" />
        </linearGradient>
      </defs>

      <path
        d="M109 15 Q124 44 130 74 Q159 95 170 128 Q174 156 153 175 Q136 191 111 190 Q86 191 67 174 Q46 155 51 127 Q59 96 90 75 Q96 41 109 15Z"
        fill="url(#patrickPink)"
        stroke="#9e4f66"
        strokeWidth="5"
      />

      <ellipse cx="87" cy="94" rx="18" ry="23" fill="white" />
      <ellipse cx="127" cy="94" rx="18" ry="23" fill="white" />

      <circle cx="90" cy="96" r="5" fill="#111" />
      <circle cx="124" cy="96" r="5" fill="#111" />

      <path
        d="M83 132 Q110 151 137 132"
        fill="#8e303e"
        stroke="#9c5063"
        strokeWidth="4"
      />

      <motion.g
        animate={{ rotate: [0, 14, -10, 12, 0] }}
        transition={{
          duration: 1.9,
          repeat: Infinity,
          repeatDelay: 3.1,
          delay: 0.5,
        }}
        style={{ transformOrigin: "54px 145px" }}
      >
        <path
          d="M57 151 Q31 136 22 112"
          fill="none"
          stroke="#ef8095"
          strokeWidth="15"
          strokeLinecap="round"
        />
        <circle
          cx="21"
          cy="109"
          r="10"
          fill="#ef8095"
          stroke="#a85268"
          strokeWidth="3"
        />
      </motion.g>
    </svg>
  );
}

export default function HeroCharacters() {
  return (
    <>
      {/* SpongeBob: peeks through lower burger layers */}
      <div className="pointer-events-none absolute bottom-[18%] left-[10%] z-[19] h-[48%] w-[34%] overflow-hidden sm:left-[7%] sm:w-[31%]">
        <motion.div
          animate={{
            x: ["-38%", "-4%", "-2%", "-38%"],
            y: ["34%", "4%", "2%", "34%"],
            rotate: [-8, -1, 3, -8],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 6.4,
            repeat: Infinity,
            repeatDelay: 2,
            times: [0, 0.18, 0.7, 1],
            ease: "easeInOut",
          }}
          className="absolute bottom-0 left-0 h-full w-full"
        >
          <SpongeBobFace />
        </motion.div>
      </div>

      {/* Patrick: peeks around the top bun */}
      <div className="pointer-events-none absolute right-[2%] top-[8%] z-[19] h-[44%] w-[30%] overflow-hidden sm:right-[0%]">
        <motion.div
          animate={{
            x: ["38%", "3%", "1%", "38%"],
            y: ["25%", "1%", "0%", "25%"],
            rotate: [10, 2, -3, 10],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            repeatDelay: 2.8,
            delay: 1.1,
            times: [0, 0.18, 0.7, 1],
            ease: "easeInOut",
          }}
          className="absolute right-0 top-0 h-full w-full"
        >
          <PatrickFace />
        </motion.div>
      </div>
    </>
  );
}
