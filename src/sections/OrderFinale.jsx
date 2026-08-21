import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  ShoppingBag,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export default function OrderFinale() {
  return (
    <section
      id="order"
      data-scene
      className="relative overflow-hidden bg-[#ff8a00] px-4 py-20 text-[#3b281c] sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.28),transparent_28%),radial-gradient(circle_at_82%_68%,rgba(255,235,76,0.25),transparent_25%)]" />

      <motion.div
        animate={{ y: [0, -14, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[3%] top-[16%] h-16 w-16 rounded-[42%] border-[7px] border-white/15 sm:h-24 sm:w-24 sm:border-[9px]"
      />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="absolute right-[3%] top-[15%] h-24 w-24 rounded-[45%] border-[9px] border-yellow-200/20 sm:h-32 sm:w-32"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-5xl">
          <div className="flex items-center gap-2">
            <Sparkles size={18} />

            <p className="text-[0.68rem] font-black uppercase tracking-[0.3em] sm:text-sm">
              Final Stop
            </p>
          </div>

          <h2 className="mt-5 text-[clamp(3.2rem,8vw,7.6rem)] font-black uppercase leading-[0.8] tracking-[-0.055em]">
            Your Pretty Patty
            <span className="block text-white">
              Is Waiting.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base font-bold leading-relaxed text-[#3b281c]/70 sm:text-xl">
            Pick your food, customize the stack, send the ticket to the kitchen,
            and finish your order.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* PICKUP COUNTER */}
          <div className="relative overflow-hidden rounded-[2rem] border-4 border-[#59331f] bg-[#f6dfa0] p-4 shadow-[0_9px_0_#a85324] sm:rounded-[2.5rem] sm:p-7 sm:shadow-[0_12px_0_#a85324] lg:p-8">
            <div className="absolute inset-x-0 top-0 h-20 bg-[#be7341] sm:h-24" />

            <div className="absolute left-1/2 top-[62px] h-6 w-[92%] -translate-x-1/2 rounded-full bg-[#76472e] sm:top-[78px]" />

            <div className="relative mt-20 sm:mt-24">
              <p className="text-[0.66rem] font-black uppercase tracking-[0.28em] text-[#d8448f] sm:text-xs">
                Pickup Counter
              </p>

              <h3 className="mt-2 text-3xl font-black uppercase sm:text-5xl">
                Order Up!
              </h3>

              <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2">
                {/* BAG */}
                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative min-h-[245px] overflow-hidden rounded-[1.7rem] border-4 border-[#5b351f] bg-[#3d2921] p-4 text-white sm:min-h-[275px] sm:rounded-[2rem] sm:p-5"
                >
                  <div className="relative z-10 flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-yellow-300 text-[#3d2921] sm:h-12 sm:w-12">
                      <ShoppingBag size={21} />
                    </div>

                    <div>
                      <p className="text-[0.58rem] font-black uppercase tracking-[0.18em] text-cyan-300 sm:text-xs">
                        Pretty Patty Bag
                      </p>

                      <p className="text-sm font-black uppercase sm:text-base">
                        Fresh From The Kitchen
                      </p>
                    </div>
                  </div>

                  <motion.div
                    animate={{
                      rotate: [-1, 1, -1],
                      y: [0, -3, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute bottom-4 left-1/2 h-36 w-[72%] -translate-x-1/2 rounded-t-[2rem] border-4 border-[#72411f] bg-[#e8b660] sm:h-40"
                  >
                    <div className="absolute left-1/2 top-5 h-16 w-16 -translate-x-1/2 rounded-full bg-[#f34ca5]" />

                    <div className="absolute left-1/2 top-[42px] -translate-x-1/2 text-center text-[0.56rem] font-black uppercase leading-tight text-white">
                      Pretty
                      <br />
                      Patty
                    </div>
                  </motion.div>
                </motion.div>

                {/* RECEIPT */}
                <motion.div
                  initial={{ rotate: 1.5 }}
                  animate={{ rotate: [1.5, -0.8, 1.5] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="rounded-[1.7rem] border-4 border-[#5b351f] bg-white p-4 shadow-[0_6px_0_#b86e3d] sm:rounded-[2rem] sm:p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-[#d8448f] sm:text-xs">
                      Receipt
                    </p>

                    <CheckCircle2 size={18} className="text-green-600" />
                  </div>

                  <p className="mt-2 text-xl font-black uppercase">
                    #0142
                  </p>

                  <div className="mt-4 space-y-3 border-y-2 border-dashed border-[#5b351f]/20 py-4">
                    <div className="flex justify-between gap-4 text-xs font-black uppercase sm:text-sm">
                      <span>Custom Patty</span>
                      <span>✓</span>
                    </div>

                    <div className="flex justify-between gap-4 text-xs font-black uppercase sm:text-sm">
                      <span>Dust Bun</span>
                      <span>✓</span>
                    </div>

                    <div className="flex justify-between gap-4 text-xs font-black uppercase sm:text-sm">
                      <span>Secret Sauce</span>
                      <span>✓</span>
                    </div>
                  </div>

                  <p className="mt-4 text-xs font-bold leading-relaxed text-[#5b351f]/55 sm:text-sm">
                    Demo receipt. Final ordering can connect to the restaurant's
                    preferred checkout system.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>

          {/* CTA STACK */}
          <div className="grid gap-4">
            <motion.a
              href="#menu"
              whileHover={{ y: -5, rotate: -0.7 }}
              whileTap={{ scale: 0.98 }}
              className="flex min-h-[165px] items-center justify-between gap-5 rounded-[2rem] border-4 border-[#57331f] bg-yellow-300 p-5 shadow-[0_8px_0_#9e5625] sm:min-h-[180px] sm:p-6"
            >
              <div>
                <p className="text-[0.65rem] font-black uppercase tracking-[0.24em] text-[#d43d87] sm:text-xs">
                  Hungry?
                </p>

                <h3 className="mt-2 text-2xl font-black uppercase sm:text-3xl">
                  Start Your Order
                </h3>

                <p className="mt-2 max-w-xs text-sm font-bold text-[#432b20]/60">
                  Jump back to the full Pretty Patty menu.
                </p>
              </div>

              <ShoppingBag size={34} className="shrink-0 sm:size-[38px]" />
            </motion.a>

            <motion.a
              href="tel:#"
              whileHover={{ y: -5, rotate: 0.7 }}
              whileTap={{ scale: 0.98 }}
              className="flex min-h-[145px] items-center justify-between gap-5 rounded-[2rem] border-4 border-[#57331f] bg-[#3b2921] p-5 text-white shadow-[0_8px_0_#6d3d24] sm:min-h-[155px] sm:p-6"
            >
              <div>
                <p className="text-[0.65rem] font-black uppercase tracking-[0.24em] text-cyan-300 sm:text-xs">
                  Call In
                </p>

                <h3 className="mt-2 text-xl font-black uppercase sm:text-2xl">
                  Place An Order
                </h3>
              </div>

              <Phone size={30} className="shrink-0 sm:size-[32px]" />
            </motion.a>

            <motion.a
              href="#"
              whileHover={{ y: -5, rotate: -0.7 }}
              whileTap={{ scale: 0.98 }}
              className="flex min-h-[145px] items-center justify-between gap-5 rounded-[2rem] border-4 border-[#57331f] bg-[#f34ca5] p-5 text-white shadow-[0_8px_0_#9d2f66] sm:min-h-[155px] sm:p-6"
            >
              <div>
                <p className="text-[0.65rem] font-black uppercase tracking-[0.24em] text-yellow-200 sm:text-xs">
                  Pull Up
                </p>

                <h3 className="mt-2 text-xl font-black uppercase sm:text-2xl">
                  Get Directions
                </h3>
              </div>

              <MapPin size={30} className="shrink-0 sm:size-[32px]" />
            </motion.a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#60341e]/20 pt-6 text-xs font-black uppercase tracking-[0.18em] text-[#60341e]/55 sm:flex-row sm:items-center sm:justify-between sm:text-sm">
          <span>Pretty Patty Paradise</span>
          <span>Welcome To The Deep End.</span>
        </div>
      </div>
    </section>
  );
}
