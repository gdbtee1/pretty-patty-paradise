import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import MobileKrustyMenu from "./MobileKrustyMenu";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-[120] w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[#078daf]/80 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="relative z-50 block leading-none"
            aria-label="Pretty Patty Paradise home"
          >
            <span className="block text-[1.05rem] font-black uppercase tracking-[-0.03em] text-white sm:text-xl">
              Pretty Patty
            </span>

            <span className="mt-1 block text-[0.62rem] font-black uppercase tracking-[0.28em] text-yellow-300 sm:text-xs">
              Paradise
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
            {[
              ["Menu", "menu"],
              ["Build a Patty", "build"],
              ["Crew", "crew"],
              ["Secret Menu", "secret"],
            ].map(([label, target]) => (
              <a
                key={target}
                href={`#${target}`}
                className="relative text-sm font-black uppercase tracking-wide text-white/90 transition hover:-translate-y-0.5 hover:text-yellow-300"
              >
                {label}
              </a>
            ))}

            <a
              href="#order"
              className="rounded-full border-3 border-[#714018] bg-yellow-300 px-6 py-3 text-sm font-black uppercase text-[#432b20] shadow-[0_5px_0_#92501e] transition hover:-translate-y-1 hover:shadow-[0_7px_0_#92501e]"
            >
              Order Now
            </a>
          </nav>

          <button
            type="button"
            aria-label="Open restaurant menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/50 bg-white/10 text-white backdrop-blur-md lg:hidden"
          >
            <Menu size={23} strokeWidth={3} />
          </button>
        </div>
      </header>

      <MobileKrustyMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}
