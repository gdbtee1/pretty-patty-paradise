import { motion, useScroll, useTransform } from "framer-motion";
import HeroCharacters from "../components/HeroCharacters";

const bubbles = Array.from({ length: 16 }, (_, index) => ({
  id: index,
  left: `${5 + ((index * 13) % 90)}%`,
  size: 7 + ((index * 8) % 22),
  delay: (index % 6) * 0.55,
  duration: 8 + (index % 5),
}));

const jellyfish = [
  { left: "7%", top: "29%", scale: 0.55, delay: 0 },
  { left: "80%", top: "25%", scale: 0.8, delay: 1.1 },
  { left: "71%", top: "59%", scale: 0.45, delay: 2 },
];

export default function Hero() {
  const { scrollYProgress } = useScroll();

  const backY = useTransform(scrollYProgress, [0, 0.18], [0, 75]);
  const midY = useTransform(scrollYProgress, [0, 0.18], [0, 115]);
  const burgerY = useTransform(scrollYProgress, [0, 0.2], [0, 90]);
  const titleY = useTransform(scrollYProgress, [0, 0.16], [0, 50]);

  return (
    <section
      id="home"
      data-scene
      className="relative min-h-[820px] overflow-hidden bg-[#109bc2] text-white sm:min-h-[900px] lg:min-h-[760px]"
    >
      {/* WATER */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,#d5fcff_0%,#71e7f5_28%,#22b8d8_55%,#087fa9_100%)]" />

      <div className="absolute inset-x-0 top-0 h-36 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.32),transparent)]" />

      {/* LIGHT RAYS */}
      <motion.div
        style={{ y: backY }}
        className="absolute left-[7%] top-[-12%] h-[68%] w-36 rotate-[12deg] bg-white/10 blur-2xl sm:w-48"
      />

      <motion.div
        style={{ y: backY }}
        className="absolute right-[14%] top-[-15%] h-[74%] w-40 -rotate-[8deg] bg-white/10 blur-2xl"
      />

      {/* FLOWER SHAPES */}
      <motion.div
        style={{ y: backY }}
        className="absolute left-[2%] top-[24%] h-20 w-20 rounded-[42%] border-[8px] border-pink-300/25 sm:h-28 sm:w-28 sm:border-[11px]"
      />

      <motion.div
        style={{ y: backY }}
        className="absolute right-[4%] top-[36%] h-14 w-14 rounded-[42%] border-[6px] border-yellow-200/25 sm:h-20 sm:w-20 sm:border-[8px]"
      />

      {/* BACKGROUND BUILDINGS */}
      <motion.div
        style={{ y: backY }}
        className="absolute bottom-[15%] left-[4%] h-32 w-16 rounded-t-[55%] bg-[#8b6b87]/25 sm:h-40 sm:w-20"
      />

      <motion.div
        style={{ y: backY }}
        className="absolute bottom-[14%] right-[6%] h-44 w-20 rounded-t-[48%] bg-[#637394]/28 sm:h-56 sm:w-24"
      />

      {/* BUBBLES */}
      {bubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          className="absolute bottom-[-45px] rounded-full border border-white/50 bg-white/5"
          style={{
            left: bubble.left,
            width: bubble.size,
            height: bubble.size,
          }}
          animate={{
            y: [0, -950],
            x: [0, bubble.id % 2 === 0 ? 18 : -18, 0],
            opacity: [0, 0.75, 0.7, 0],
          }}
          transition={{
            duration: bubble.duration,
            delay: bubble.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* JELLYFISH */}
      {jellyfish.map((jelly, index) => (
        <motion.div
          key={index}
          className="absolute z-[2]"
          style={{
            left: jelly.left,
            top: jelly.top,
            scale: jelly.scale,
          }}
          animate={{
            y: [0, -18, 0],
            x: [0, 10, 0],
            rotate: [-3, 3, -3],
          }}
          transition={{
            duration: 5 + index,
            delay: jelly.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="relative h-16 w-16 rounded-t-[55%] rounded-b-[36%] border-4 border-white/25 bg-[#f6a2d9]/55 sm:h-20 sm:w-20">
            <div className="absolute bottom-[-26px] left-3 h-8 w-2 rounded-full bg-[#f6a2d9]/45" />
            <div className="absolute bottom-[-34px] left-7 h-11 w-2 rounded-full bg-[#f6a2d9]/45" />
            <div className="absolute bottom-[-25px] right-3 h-8 w-2 rounded-full bg-[#f6a2d9]/45" />
          </div>
        </motion.div>
      ))}

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto grid max-w-7xl gap-3 px-4 pb-36 pt-28 sm:px-6 sm:pb-44 sm:pt-32 lg:min-h-[760px] lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-8 lg:px-8 lg:pb-24 lg:pt-24">
        {/* COPY */}
        <motion.div
          style={{ y: titleY }}
          className="relative z-30 mx-auto max-w-xl text-center lg:mx-0 lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-flex rounded-full border-2 border-white/25 bg-white/10 px-3 py-2 backdrop-blur-md sm:px-4"
          >
            <span className="text-[0.62rem] font-black uppercase tracking-[0.28em] text-yellow-200 sm:text-xs">
              Fresh From Bikini Bottom
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.85,
              type: "spring",
              stiffness: 75,
            }}
            className="relative"
          >
            <span className="block text-[clamp(3.25rem,15vw,6.9rem)] font-black uppercase leading-[0.78] tracking-[-0.06em] text-white drop-shadow-[0_8px_0_rgba(0,70,100,0.3)]">
              Pretty
            </span>

            <span className="block text-[clamp(3.25rem,15vw,6.9rem)] font-black uppercase leading-[0.78] tracking-[-0.06em] text-white drop-shadow-[0_8px_0_rgba(0,70,100,0.3)]">
              Patty
            </span>

            <motion.span
              animate={{
                rotate: [-1, 1, -1],
                scale: [1, 1.012, 1],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="mt-2 block origin-center text-[clamp(3.1rem,14vw,6.7rem)] font-black uppercase leading-[0.82] tracking-[-0.055em] text-yellow-300 drop-shadow-[0_8px_0_rgba(150,70,0,0.3)] lg:origin-left"
            >
              Paradise
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mx-auto mt-6 max-w-lg text-base font-black leading-relaxed text-white/90 sm:text-lg lg:mx-0 lg:text-xl"
          >
            Wild burgers. Crazy dust buns. Bikini Bottom energy in every bite.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mx-auto mt-7 grid max-w-sm gap-3 sm:max-w-none sm:grid-cols-2 lg:mx-0 lg:max-w-md"
          >
            <motion.a
              href="#menu"
              whileHover={{ scale: 1.04, rotate: -1 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full border-4 border-[#7b431e] bg-yellow-300 px-6 py-4 text-center text-sm font-black uppercase text-[#4c2c18] shadow-[0_7px_0_#9e5625]"
            >
              Explore Menu
            </motion.a>

            <motion.a
              href="#build"
              whileHover={{ scale: 1.04, rotate: 1 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full border-4 border-white bg-white/10 px-6 py-4 text-center text-sm font-black uppercase text-white backdrop-blur-md"
            >
              Build A Patty
            </motion.a>
          </motion.div>
        </motion.div>

        {/* BURGER STAGE */}
        <motion.div
          style={{ y: burgerY }}
          className="relative mx-auto mt-1 flex min-h-[340px] w-full max-w-[520px] items-center justify-center sm:min-h-[420px] lg:mt-0 lg:min-h-[540px] lg:max-w-[610px]"
        >
          <HeroCharacters />

          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.32, 0.56, 0.32],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute h-[260px] w-[260px] rounded-full bg-yellow-200/20 blur-3xl sm:h-[360px] sm:w-[360px] lg:h-[430px] lg:w-[430px]"
          />

          <motion.div
            animate={{
              y: [0, -14, 0],
              rotate: [-1.7, 1.7, -1.7],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{
              scale: 1.04,
              rotate: 3,
            }}
            className="relative z-20 flex w-[235px] flex-col items-center sm:w-[300px] lg:w-[360px]"
          >
            <div className="relative h-20 w-full rounded-t-[55%] border-[4px] border-[#8d5025] bg-[#ffd62f] sm:h-24 lg:h-28">
              {[
                ["18%", "31%"],
                ["35%", "19%"],
                ["50%", "39%"],
                ["67%", "24%"],
                ["78%", "47%"],
              ].map(([left, top], index) => (
                <div
                  key={index}
                  className="absolute h-1.5 w-3 rotate-12 rounded-full bg-[#a95d1c]/70 sm:h-2 sm:w-4"
                  style={{ left, top }}
                />
              ))}
            </div>

            <div className="-mt-1 h-6 w-[91%] rounded-full bg-[#32b64c] sm:h-8" />
            <div className="-mt-2 h-8 w-[86%] rounded-full bg-[#ff3b43] sm:h-10" />

            <div className="-mt-2 h-12 w-[90%] rounded-[48%] bg-[#c74508] sm:h-14" />
            <div className="-mt-2 h-7 w-[92%] rounded-full bg-[#ffc51d] sm:h-8" />
            <div className="-mt-1 h-14 w-[88%] rounded-[50%] bg-[#754021] sm:h-16" />

            <motion.div
              animate={{
                backgroundColor: [
                  "#f85db0",
                  "#5edcf7",
                  "#bb74f1",
                  "#f85db0",
                ],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
              className="-mt-2 h-16 w-full rounded-b-[55%] border-[4px] border-[#8d5025] sm:h-20"
            />
          </motion.div>

          {[0, 1, 2, 3].map((item) => (
            <motion.div
              key={item}
              animate={{ rotate: 360 }}
              transition={{
                duration: 8 + item,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-[270px] w-[270px] sm:h-[360px] sm:w-[360px] lg:h-[440px] lg:w-[440px]"
            >
              <motion.div
                animate={{
                  scale: [1, 1.45, 1],
                  opacity: [0.25, 0.9, 0.25],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: item * 0.3,
                }}
                className="absolute left-1/2 top-0 h-2 w-2 rounded-full bg-yellow-200"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* SAND */}
      <motion.div
        style={{ y: midY }}
        className="absolute inset-x-0 bottom-0 z-[4] h-[24%] bg-[linear-gradient(to_top,#e5c76e_0%,#f2dd8d_60%,transparent_100%)]"
      />

      {/* CORAL */}
      <motion.div
        style={{ y: midY }}
        className="absolute bottom-[2%] left-[5%] z-[5] h-28 w-10 rounded-t-full bg-[#ec8a78]/65 sm:h-40 sm:w-14"
      >
        <div className="absolute -left-4 top-8 h-16 w-7 -rotate-[25deg] rounded-full bg-[#ec8a78]" />
        <div className="absolute -right-4 top-12 h-16 w-7 rotate-[28deg] rounded-full bg-[#ec8a78]" />
      </motion.div>

      <motion.div
        style={{ y: midY }}
        className="absolute bottom-[1%] right-[8%] z-[5] h-32 w-12 rounded-t-full bg-[#876fa4]/55 sm:h-44 sm:w-16"
      />
    </section>
  );
}
