import Navbar from "./components/navigation/Navbar";
import Hero from "./sections/Hero";
import Menu from "./sections/Menu";
import BuildPatty from "./sections/BuildPatty";
import Crew from "./sections/Crew";
import SecretMenu from "./sections/SecretMenu";
import OrderFinale from "./sections/OrderFinale";

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0798bd] text-white">
      <Navbar />

      <main className="relative">
        <Hero />

        {/* OCEAN → MENU */}
        <div className="relative z-20 h-20 overflow-hidden bg-[#f7dc69] sm:h-28">
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="absolute -top-14 h-24 w-full sm:h-28"
            aria-hidden="true"
          >
            <path
              d="M0 82C160 30 303 111 474 68C654 22 760 107 956 63C1128 25 1266 79 1440 48V120H0Z"
              fill="#f7dc69"
            />
          </svg>

          <div className="absolute left-[9%] top-6 h-4 w-4 rounded-full bg-[#b17b42]/25" />
          <div className="absolute left-[24%] top-12 h-3 w-3 rounded-full bg-[#b17b42]/20" />
          <div className="absolute right-[13%] top-7 h-6 w-6 rounded-full bg-[#b17b42]/20" />
        </div>

        <Menu />

        {/* MENU → LAB */}
        <div className="relative z-20 h-28 overflow-hidden bg-[#f7dc69] sm:h-36">
          <div className="absolute -bottom-14 left-1/2 h-36 w-[130%] -translate-x-1/2 rounded-[50%] bg-[#f34ca5] sm:h-44" />

          <div className="absolute left-[7%] top-5 h-16 w-4 rotate-12 rounded-full bg-[#49bd70]" />
          <div className="absolute left-[12%] top-9 h-12 w-3 -rotate-12 rounded-full bg-[#49bd70]" />

          <div className="absolute right-[7%] top-6 h-16 w-4 -rotate-12 rounded-full bg-[#49bd70]" />
          <div className="absolute right-[12%] top-10 h-12 w-3 rotate-12 rounded-full bg-[#49bd70]" />
        </div>

        <BuildPatty />

        {/* LAB → CREW */}
        <div className="relative h-28 overflow-hidden bg-[#f34ca5] sm:h-36">
          <div className="absolute -bottom-16 left-1/2 h-36 w-[135%] -translate-x-1/2 rounded-[50%] bg-[#0798bd] sm:h-44" />
        </div>

        <Crew />

        {/* CREW → SECRET */}
        <div className="relative h-32 overflow-hidden bg-[#0798bd] sm:h-40">
          <div className="absolute bottom-0 left-1/2 h-36 w-[120%] -translate-x-1/2 rounded-t-[50%] bg-[#02050d] sm:h-44" />

          <div className="absolute bottom-6 left-[18%] h-2 w-2 rounded-full bg-green-300/30" />
          <div className="absolute bottom-12 left-[47%] h-3 w-3 rounded-full bg-green-300/20" />
          <div className="absolute bottom-8 right-[19%] h-2 w-2 rounded-full bg-green-300/25" />
        </div>

        <SecretMenu />

        {/* SECRET → FINALE */}
        <div className="relative h-28 overflow-hidden bg-[#02050d] sm:h-36">
          <div className="absolute -bottom-20 left-1/2 h-44 w-[135%] -translate-x-1/2 rounded-[50%] bg-[#ff8a00]" />

          <div className="absolute bottom-4 left-[12%] h-4 w-4 rounded-full bg-yellow-200/20" />
          <div className="absolute bottom-10 right-[16%] h-6 w-6 rounded-full bg-yellow-200/15" />
        </div>

        <OrderFinale />
      </main>
    </div>
  );
}

export default App;
