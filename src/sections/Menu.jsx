import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import OrderScene from "../components/OrderScene";

const items = [
  {
    name: "Gary Melt Burger",
    description: "A melty, loaded burger built for maximum comfort-food chaos.",
    accent: "from-pink-400 to-fuchsia-500",
    food: "gary",
  },
  {
    name: "Flamin' Hot Dog",
    description: "Hot Cheeto flavor, nacho cheese, jalapeños, and serious heat.",
    accent: "from-red-500 to-orange-400",
    food: "hotdog",
  },
  {
    name: "Buffalo Chicken Melt",
    description: "Buffalo chicken, melted cheese, and bold sauce-packed flavor.",
    accent: "from-orange-400 to-red-500",
    food: "buffalo",
  },
  {
    name: "Island Burger",
    description: "A tropical-style loaded burger with sweet-and-savory energy.",
    accent: "from-lime-400 to-cyan-400",
    food: "island",
  },
  {
    name: "Krabby Patty",
    description: "The signature Bikini Bottom-inspired burger.",
    accent: "from-yellow-300 to-orange-400",
    food: "krabby",
  },
  {
    name: "Mrs. Puff Burger",
    description: "A stacked specialty burger built big and loaded.",
    accent: "from-pink-300 to-purple-400",
    food: "puff",
  },
  {
    name: "Ray's Dorito Burger",
    description: "A crunchy loaded burger featuring Doritos-inspired flavor.",
    accent: "from-orange-500 to-yellow-300",
    food: "dorito",
  },
  {
    name: "Regular Hot Dog",
    description: "The simple classic when you want to keep it traditional.",
    accent: "from-amber-300 to-red-400",
    food: "regularDog",
  },
];

const dustBuns = [
  { name: "Blue Takis Dust Bun", color: "#2689ea" },
  { name: "Doritos Dust Bun", color: "#ef741d" },
  { name: "Red Cheeto Dust Bun", color: "#df312e" },
];

function HotDogVisual({ flamin }) {
  return (
    <div className="relative h-36 w-[190px] sm:w-[205px]">
      <motion.div
        animate={{ rotate: [-4, -2, -4] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute left-1/2 top-1/2 h-[68px] w-full -translate-x-1/2 -translate-y-1/2 rounded-full border-[4px] border-[#7c461f] bg-[linear-gradient(#edb86a,#c98243)]"
      />

      <div className="absolute left-1/2 top-1/2 h-[38px] w-[82%] -translate-x-1/2 -translate-y-1/2 -rotate-[4deg] rounded-full border-2 border-[#762b1f] bg-[linear-gradient(#ce4e32,#9b2d24)]" />

      {flamin && (
        <>
          <div className="absolute left-1/2 top-[46%] h-3 w-[68%] -translate-x-1/2 -rotate-[4deg] rounded-full bg-yellow-300" />

          {[
            ["28%", "31%"],
            ["43%", "54%"],
            ["62%", "30%"],
            ["71%", "51%"],
          ].map(([left, top], index) => (
            <span
              key={index}
              className="absolute h-3 w-3 rounded-full border border-green-800 bg-green-500"
              style={{ left, top }}
            />
          ))}

          <div className="absolute right-0 top-1 rotate-12 rounded-full border-2 border-red-800 bg-red-500 px-2 py-1 text-[8px] font-black uppercase text-yellow-100">
            Hot
          </div>
        </>
      )}
    </div>
  );
}

function BurgerVisual({ type }) {
  if (type === "hotdog") return <HotDogVisual flamin />;
  if (type === "regularDog") return <HotDogVisual />;

  const isChicken = type === "buffalo";

  return (
    <div className="relative flex w-[165px] flex-col items-center sm:w-[185px]">
      <div className="relative h-[58px] w-full rounded-t-[54%] border-[4px] border-[#80451f] bg-[linear-gradient(#ffd45c,#e8a847)]">
        <span className="absolute left-[20%] top-[24%] h-1.5 w-3 rotate-12 rounded-full bg-[#92501d]/65" />
        <span className="absolute left-[42%] top-[16%] h-1.5 w-3 -rotate-12 rounded-full bg-[#92501d]/65" />
        <span className="absolute right-[20%] top-[34%] h-1.5 w-3 rotate-12 rounded-full bg-[#92501d]/65" />
      </div>

      {type === "island" && (
        <div className="-mt-1 h-[16px] w-[76%] rounded-full border border-[#bc8b1d] bg-yellow-300" />
      )}

      <div className="-mt-1 h-[18px] w-[88%] rounded-[45%] border border-green-800 bg-green-500" />

      <div className="-mt-1 h-[21px] w-[82%] rounded-[45%] border border-red-800 bg-red-500" />

      {type === "gary" && (
        <div className="-mt-1 h-[18px] w-[82%] rounded-full bg-pink-300" />
      )}

      {type === "puff" && (
        <>
          <div className="-mt-1 h-[18px] w-[84%] rounded-full bg-yellow-300" />
          <div className="-mt-1 h-[19px] w-[78%] rounded-full bg-[#d69be8]" />
        </>
      )}

      <div
        className={`-mt-1 w-[88%] rounded-[44%] border-[3px] ${
          isChicken
            ? "h-[46px] border-[#8d471a] bg-[linear-gradient(#e89b36,#b85d20)]"
            : "h-[42px] border-[#4b2919] bg-[linear-gradient(#87502f,#512817)]"
        }`}
      />

      {type === "buffalo" && (
        <div className="-mt-2 h-[12px] w-[72%] rounded-full bg-orange-500" />
      )}

      {type === "dorito" && (
        <div className="-mt-1 flex h-[22px] w-[86%] items-center justify-center gap-1">
          <span className="h-4 w-4 rotate-45 bg-orange-500" />
          <span className="h-4 w-4 rotate-[20deg] bg-yellow-500" />
          <span className="h-4 w-4 rotate-[-30deg] bg-orange-500" />
          <span className="h-4 w-4 rotate-[55deg] bg-yellow-400" />
        </div>
      )}

      <div className="-mt-1 h-[38px] w-full rounded-b-[55%] border-[4px] border-[#80451f] bg-[linear-gradient(#eaa64b,#d58b37)]" />
    </div>
  );
}

export default function Menu() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [order, setOrder] = useState([]);

  const addToOrder = (item) => {
    if (!item) return;
    setOrder((current) => [...current, item]);
  };

  return (
    <>
      <section
        id="menu"
        data-scene
        className="relative overflow-hidden bg-[#f7dc69] px-4 py-20 text-[#432b20] sm:px-6 sm:py-24 lg:px-8 lg:py-28"
      >
        <div className="absolute left-[-70px] top-20 h-52 w-52 rounded-full bg-pink-400/30 blur-3xl" />
        <div className="absolute right-[-60px] top-1/3 h-60 w-60 rounded-full bg-cyan-400/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[0.68rem] font-black uppercase tracking-[0.28em] text-[#b74755] sm:text-sm"
            >
              Straight Outta Bikini Bottom
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-3 text-[clamp(3.3rem,11vw,7rem)] font-black uppercase leading-[0.82] tracking-[-0.055em]"
            >
              Pick Your
              <span className="block text-[#ec4fa0]">
                Paradise
              </span>
            </motion.h2>

            <p className="mx-auto mt-5 max-w-2xl text-base font-bold leading-relaxed text-[#5c402f]/75 sm:text-lg">
              Loaded burgers, melts, hot dogs, and dust buns built to feel as bold as the brand itself.
            </p>
          </div>

          <div className="mt-12 grid auto-rows-fr gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {items.map((item, index) => (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ delay: index * 0.035 }}
                whileHover={{ y: -6 }}
                className="group grid h-full min-h-[455px] grid-rows-[190px_1fr_auto] overflow-hidden rounded-[2rem] border-4 border-[#6d432b] bg-[#fff4c9] p-3.5 shadow-[0_8px_0_#8a552f] sm:min-h-[470px] sm:p-4"
              >
                <div
                  className={`relative flex h-full items-center justify-center overflow-hidden rounded-[1.45rem] bg-gradient-to-br ${item.accent}`}
                >
                  <motion.div
                    animate={{ y: [0, -6, 0], rotate: [-1, 1, -1] }}
                    transition={{
                      duration: 3.4 + index * 0.08,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <BurgerVisual type={item.food} />
                  </motion.div>

                  <div className="absolute right-2.5 top-2.5 rounded-full bg-white/80 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-[#4b3022] sm:right-3 sm:top-3 sm:px-3 sm:text-[10px]">
                    Pretty Patty
                  </div>
                </div>

                <div className="flex flex-col px-1 pb-4 pt-4 sm:pt-5">
                  <h3 className="min-h-[48px] text-[1.05rem] font-black uppercase leading-[1.05] sm:min-h-[52px] sm:text-xl">
                    {item.name}
                  </h3>

                  <p className="mt-3 min-h-[72px] text-sm font-bold leading-relaxed text-[#684937]/70">
                    {item.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="w-full rounded-full border-2 border-[#663e27] bg-[#432b20] px-4 py-3.5 text-sm font-black uppercase text-[#ffe47a] transition group-hover:-translate-y-0.5 group-hover:bg-[#ec4fa0] group-hover:text-white"
                >
                  View Patty
                </button>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-14 overflow-hidden rounded-[2rem] border-4 border-[#563522] bg-[#39271f] p-5 text-white shadow-[0_9px_0_#271912] sm:mt-16 sm:rounded-[2.4rem] sm:p-8"
          >
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.3em] text-cyan-300">
                  Pick Your Dust
                </p>

                <h3 className="mt-3 text-[clamp(2.7rem,7vw,5rem)] font-black uppercase leading-[0.9] tracking-[-0.04em]">
                  Turn The Bun
                  <span className="block text-pink-400">
                    All The Way Up.
                  </span>
                </h3>

                <p className="mt-4 max-w-lg font-bold leading-relaxed text-white/65">
                  Blue Takis, Doritos, or Red Cheeto dust changes the personality of the whole burger.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {dustBuns.map((bun, index) => (
                  <motion.button
                    key={bun.name}
                    type="button"
                    whileHover={{ y: -5, rotate: index - 1 }}
                    whileTap={{ scale: 0.97 }}
                    className="grid min-h-[190px] grid-rows-[1fr_auto] rounded-[1.5rem] border-2 border-white/15 bg-white/[0.07] p-4 text-left backdrop-blur-sm sm:min-h-[210px] sm:p-5"
                  >
                    <div className="flex items-center justify-center">
                      <motion.div
                        animate={{
                          scaleX: [1, 1.05, 1],
                        }}
                        transition={{
                          duration: 3 + index * 0.3,
                          repeat: Infinity,
                        }}
                        className="relative h-14 w-28 rounded-[50%] border-4 border-[#6b3d22]"
                        style={{ background: bun.color }}
                      >
                        <div className="absolute inset-0 rounded-[50%] bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.25),transparent_35%)]" />
                      </motion.div>
                    </div>

                    <span className="mt-4 text-sm font-black uppercase leading-tight">
                      {bun.name}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {order.length > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-4 right-4 z-[150] flex items-center gap-3 rounded-full border-[3px] border-[#633820] bg-yellow-300 px-4 py-3 text-[#432b20] shadow-[0_6px_0_#8d4e24]"
        >
          <ShoppingBag size={19} strokeWidth={3} />

          <span className="text-xs font-black uppercase sm:text-sm">
            {order.length} {order.length === 1 ? "Item" : "Items"}
          </span>
        </motion.div>
      )}

      <OrderScene
        open={Boolean(selectedItem)}
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddToOrder={addToOrder}
      />
    </>
  );
}
