import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DndContext,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Check,
  GripVertical,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
} from "lucide-react";

const bunOptions = [
  { id: "classic", label: "Classic Bun", top: "#f2b85a", bottom: "#e9a64e" },
  { id: "blue", label: "Blue Takis", top: "#3ea9ef", bottom: "#2f8ed0" },
  { id: "dorito", label: "Doritos Dust", top: "#ef7d22", bottom: "#d96116" },
  { id: "cheeto", label: "Red Cheeto", top: "#e33e32", bottom: "#c82d27" },
];

const ingredientLibrary = [
  { id: "beef", label: "Beef Patty", type: "patty" },
  { id: "chicken", label: "Crispy Chicken", type: "chicken" },
  { id: "cheese", label: "American Cheese", type: "cheese" },
  { id: "lettuce", label: "Lettuce", type: "lettuce" },
  { id: "tomato", label: "Tomato", type: "tomato" },
  { id: "onion", label: "Onion", type: "onion" },
  { id: "pickles", label: "Pickles", type: "pickles" },
  { id: "bacon", label: "Bacon", type: "bacon" },
  { id: "jalapeno", label: "Jalapeños", type: "jalapeno" },
  { id: "doritos", label: "Dorito Crunch", type: "doritos" },
];

const sauceOptions = [
  { id: "paradise", label: "Paradise Sauce", type: "pink" },
  { id: "buffalo", label: "Buffalo Sauce", type: "orange" },
  { id: "secret", label: "Secret Sauce", type: "yellow" },
];

const ingredientStyles = {
  patty:
    "h-[42px] sm:h-[48px] rounded-[48%] border-[3px] border-[#422216] bg-[linear-gradient(#92522f,#542817)]",
  chicken:
    "h-[46px] sm:h-[54px] rounded-[42%] border-[3px] border-[#7c3f19] bg-[linear-gradient(#e7a03f,#b96121)]",
  cheese:
    "h-[19px] sm:h-[22px] rounded-[18%] border-2 border-[#d49b13] bg-[#ffd538]",
  lettuce:
    "h-[22px] sm:h-[25px] rounded-[45%] border-2 border-[#277e32] bg-[#39b94e]",
  tomato:
    "h-[20px] sm:h-[23px] rounded-[50%] border-2 border-[#a92424] bg-[#ec4038]",
  onion:
    "h-[17px] sm:h-[19px] rounded-[50%] border-2 border-[#985ca6] bg-[#d599df]",
  pickles:
    "h-[16px] sm:h-[18px] rounded-[50%] border-2 border-[#39782b] bg-[#62a542]",
  bacon:
    "h-[16px] sm:h-[18px] rounded-[40%] border-2 border-[#7d251d] bg-[linear-gradient(90deg,#9a2f22,#d86639,#8c281e)]",
  jalapeno:
    "h-[17px] sm:h-[19px] rounded-[50%] border-2 border-[#287228] bg-[#4e9f3c]",
  doritos:
    "h-[21px] sm:h-[24px] rounded-[22%] border-2 border-[#a74312] bg-[#ef7b20]",
};

function SortableIngredient({ ingredient, index, onRemove, compressed }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: ingredient.uid });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    width: ingredient.type === "cheese" ? "92%" : "88%",
    zIndex: isDragging ? 60 : index + 1,
  };

  return (
    <motion.div
      layout
      ref={setNodeRef}
      style={style}
      className={`relative flex items-center justify-center ${
        compressed ? "-my-[2px]" : "my-[1px]"
      }`}
    >
      <div
        className={`relative w-full shadow-[0_4px_0_rgba(55,25,12,0.13)] ${
          ingredientStyles[ingredient.type]
        }`}
      >
        {ingredient.type === "cheese" && (
          <>
            <span className="absolute -bottom-2 left-[18%] h-4 w-4 rotate-45 bg-[#ffd538]" />
            <span className="absolute -bottom-2 right-[20%] h-4 w-4 rotate-45 bg-[#ffd538]" />
          </>
        )}

        {ingredient.type === "doritos" && (
          <div className="absolute inset-0 flex items-center justify-center gap-1">
            <span className="h-3 w-3 rotate-45 bg-orange-200/70" />
            <span className="h-3 w-3 rotate-[20deg] bg-orange-100/60" />
            <span className="h-3 w-3 rotate-[-30deg] bg-yellow-200/60" />
          </div>
        )}
      </div>

      <button
        type="button"
        {...attributes}
        {...listeners}
        className="absolute -left-9 flex h-8 w-8 touch-none items-center justify-center rounded-full bg-white/10 text-white/60 active:cursor-grabbing sm:-left-11"
        aria-label={`Drag ${ingredient.label}`}
      >
        <GripVertical size={16} />
      </button>

      <button
        type="button"
        onClick={() => onRemove(ingredient.uid)}
        className="absolute -right-9 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/60 transition hover:bg-red-500/30 hover:text-white sm:-right-11"
        aria-label={`Remove ${ingredient.label}`}
      >
        <Trash2 size={15} />
      </button>
    </motion.div>
  );
}

function Bun({ top, bun, compressed }) {
  return (
    <motion.div
      layout
      className={`relative w-full border-[4px] border-[#7c421f] ${
        top
          ? `${compressed ? "h-[62px]" : "h-[70px]"} sm:h-[78px] rounded-t-[55%] rounded-b-[18%]`
          : `${compressed ? "h-[40px]" : "h-[44px]"} sm:h-[48px] rounded-b-[55%] rounded-t-[18%]`
      }`}
      style={{
        background: top
          ? `linear-gradient(${bun.top}, ${bun.bottom})`
          : `linear-gradient(${bun.bottom}, ${bun.top})`,
      }}
    >
      {top && (
        <>
          <span className="absolute left-[20%] top-[30%] h-2 w-4 rotate-12 rounded-full bg-[#8d531d]/55" />
          <span className="absolute left-[42%] top-[18%] h-2 w-4 -rotate-12 rounded-full bg-[#8d531d]/55" />
          <span className="absolute right-[22%] top-[32%] h-2 w-4 rotate-12 rounded-full bg-[#8d531d]/55" />
        </>
      )}
    </motion.div>
  );
}

export default function BuildPatty() {
  const [bunId, setBunId] = useState("classic");
  const [sauceId, setSauceId] = useState("paradise");
  const [ingredients, setIngredients] = useState([
    { uid: "beef-1", id: "beef", label: "Beef Patty", type: "patty" },
    { uid: "cheese-1", id: "cheese", label: "American Cheese", type: "cheese" },
    { uid: "lettuce-1", id: "lettuce", label: "Lettuce", type: "lettuce" },
    { uid: "tomato-1", id: "tomato", label: "Tomato", type: "tomato" },
  ]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 180,
        tolerance: 8,
      },
    }),
  );

  const bun = bunOptions.find((item) => item.id === bunId) || bunOptions[0];
  const sauce =
    sauceOptions.find((item) => item.id === sauceId) || sauceOptions[0];

  const compressed = ingredients.length >= 7;
  const heavilyCompressed = ingredients.length >= 10;

  const addIngredient = (item) => {
    setIngredients((current) => [
      ...current,
      {
        ...item,
        uid: `${item.id}-${Date.now()}-${Math.random()}`,
      },
    ]);
  };

  const removeIngredient = (uid) => {
    setIngredients((current) =>
      current.filter((ingredient) => ingredient.uid !== uid),
    );
  };

  const handleDragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) return;

    setIngredients((current) => {
      const oldIndex = current.findIndex((item) => item.uid === active.id);
      const newIndex = current.findIndex((item) => item.uid === over.id);

      return arrayMove(current, oldIndex, newIndex);
    });
  };

  const reset = () => {
    setBunId("classic");
    setSauceId("paradise");
    setIngredients([
      { uid: "beef-reset", id: "beef", label: "Beef Patty", type: "patty" },
      {
        uid: "cheese-reset",
        id: "cheese",
        label: "American Cheese",
        type: "cheese",
      },
      {
        uid: "lettuce-reset",
        id: "lettuce",
        label: "Lettuce",
        type: "lettuce",
      },
      {
        uid: "tomato-reset",
        id: "tomato",
        label: "Tomato",
        type: "tomato",
      },
    ]);
  };

  const totalLayers = useMemo(
    () => ingredients.length + 3,
    [ingredients],
  );

  return (
    <section
      id="build"
      data-scene
      className="relative overflow-hidden bg-[#f34ca5] px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="absolute inset-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="absolute -left-20 top-28 h-64 w-64 rounded-[45%] border-[14px] border-yellow-200/10"
        />

        <motion.div
          animate={{ y: [0, -24, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[-40px] top-[38%] h-48 w-48 rounded-full border-[12px] border-cyan-200/10"
        />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-5xl">
          <div className="flex items-center gap-2 text-yellow-200">
            <Sparkles size={18} />

            <span className="text-[0.67rem] font-black uppercase tracking-[0.3em] sm:text-sm">
              Pretty Patty Laboratory
            </span>
          </div>

          <h2 className="mt-5 text-[clamp(3.2rem,8vw,7.7rem)] font-black uppercase leading-[0.8] tracking-[-0.055em]">
            Build It.
            <span className="block text-yellow-300">Stack It.</span>
            <span className="block">Make It Yours.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-base font-bold leading-relaxed text-white/80 sm:text-xl">
            Add ingredients, remove them, or drag layers into any order you want.
            The burger reshapes itself as the stack grows.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[2rem] border-4 border-[#60351f] bg-[#fff0b5] text-[#432b20] shadow-[0_10px_0_#91325f] sm:mt-12 sm:rounded-[2.5rem] sm:shadow-[0_12px_0_#91325f]">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            {/* LIVE BURGER */}
            <div className="relative flex min-h-[540px] flex-col overflow-hidden bg-[#35251f] p-4 text-white sm:min-h-[650px] sm:p-7 lg:min-h-[760px] lg:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,220,80,0.18),transparent_45%)]" />

              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[0.65rem] font-black uppercase tracking-[0.25em] text-cyan-300 sm:text-xs">
                    Live Patty
                  </p>

                  <h3 className="mt-1 text-xl font-black uppercase sm:text-3xl">
                    Paradise Custom
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={reset}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-white/15 bg-white/10 transition hover:-rotate-12 hover:bg-white/20 sm:h-11 sm:w-11"
                  aria-label="Reset burger"
                >
                  <RotateCcw size={18} />
                </button>
              </div>

              <div className="relative z-10 flex flex-1 items-center justify-center px-10 py-8 sm:px-12 sm:py-12">
                <motion.div
                  layout
                  className={`relative ${
                    heavilyCompressed
                      ? "w-[60%]"
                      : compressed
                        ? "w-[66%]"
                        : "w-[72%]"
                  } max-w-[390px]`}
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.04, 1],
                      opacity: [0.28, 0.55, 0.28],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                    className="absolute left-1/2 top-1/2 h-[100%] w-[125%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-200/10 blur-3xl"
                  />

                  <motion.div
                    layout
                    className="relative flex flex-col items-center"
                    style={{
                      scale: heavilyCompressed ? 0.88 : 1,
                    }}
                  >
                    <Bun top bun={bun} compressed={compressed} />

                    <motion.div
                      layout
                      className="relative flex w-full flex-col items-center py-1"
                      style={{
                        gap: compressed ? "0px" : "2px",
                      }}
                    >
                      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
                        <SortableContext
                          items={ingredients.map((item) => item.uid)}
                          strategy={verticalListSortingStrategy}
                        >
                          <AnimatePresence mode="popLayout">
                            {ingredients.map((ingredient, index) => (
                              <SortableIngredient
                                key={ingredient.uid}
                                ingredient={ingredient}
                                index={index}
                                compressed={compressed}
                                onRemove={removeIngredient}
                              />
                            ))}
                          </AnimatePresence>
                        </SortableContext>
                      </DndContext>

                      <motion.div
                        layout
                        className={`my-1 h-[12px] w-[78%] rounded-full sm:h-[14px] ${
                          sauce.type === "pink"
                            ? "bg-[#f352a0]"
                            : sauce.type === "orange"
                              ? "bg-[#f06e27]"
                              : "bg-[#f5cf38]"
                        }`}
                      />
                    </motion.div>

                    <Bun bun={bun} compressed={compressed} />
                  </motion.div>

                  <motion.div
                    layout
                    className="mx-auto mt-7 h-4 w-[86%] rounded-[50%] bg-black/30 blur-md sm:mt-8 sm:h-5"
                  />
                </motion.div>
              </div>

              <div className="relative z-10 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-2xl bg-white/8 px-2 py-3">
                  <span className="block text-[9px] font-black uppercase tracking-wider text-white/45 sm:text-[10px]">
                    Layers
                  </span>
                  <span className="mt-1 block text-sm font-black sm:text-base">
                    {totalLayers}
                  </span>
                </div>

                <div className="rounded-2xl bg-white/8 px-2 py-3">
                  <span className="block text-[9px] font-black uppercase tracking-wider text-white/45 sm:text-[10px]">
                    Bun
                  </span>
                  <span className="mt-1 block truncate text-[10px] font-black sm:text-sm">
                    {bun.label}
                  </span>
                </div>

                <div className="rounded-2xl bg-white/8 px-2 py-3">
                  <span className="block text-[9px] font-black uppercase tracking-wider text-white/45 sm:text-[10px]">
                    Status
                  </span>
                  <span className="mt-1 block text-xs font-black text-yellow-300 sm:text-base">
                    Ready
                  </span>
                </div>
              </div>
            </div>

            {/* CONTROLS */}
            <div className="p-4 sm:p-7 lg:p-8">
              <div>
                <p className="text-[0.66rem] font-black uppercase tracking-[0.25em] text-[#d83b88] sm:text-xs">
                  Step 01
                </p>

                <h3 className="mt-1 text-2xl font-black uppercase sm:text-3xl">
                  Choose Your Bun
                </h3>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {bunOptions.map((option) => {
                    const selected = bunId === option.id;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setBunId(option.id)}
                        className={`min-h-[118px] rounded-[1.3rem] border-[3px] p-3 text-left transition sm:min-h-[128px] sm:p-4 ${
                          selected
                            ? "border-[#5d3420] bg-yellow-200 shadow-[0_5px_0_#a35f2c]"
                            : "border-[#65422d]/20 bg-white/60 hover:bg-white"
                        }`}
                      >
                        <div
                          className="h-10 w-full rounded-full border-2 border-[#75411f] sm:h-12"
                          style={{
                            background: `linear-gradient(${option.top}, ${option.bottom})`,
                          }}
                        />

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span className="text-xs font-black uppercase leading-tight sm:text-sm">
                            {option.label}
                          </span>

                          {selected && (
                            <Check size={16} strokeWidth={4} />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 border-t-2 border-[#6c492f]/15 pt-7 sm:mt-9 sm:pt-8">
                <p className="text-[0.66rem] font-black uppercase tracking-[0.25em] text-[#d83b88] sm:text-xs">
                  Step 02
                </p>

                <h3 className="mt-1 text-2xl font-black uppercase sm:text-3xl">
                  Add Ingredients
                </h3>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {ingredientLibrary.map((ingredient) => (
                    <button
                      key={ingredient.id}
                      type="button"
                      onClick={() => addIngredient(ingredient)}
                      className="group flex min-h-[102px] flex-col justify-between rounded-[1.3rem] border-[3px] border-[#65422d]/20 bg-white/60 p-3 text-left transition hover:-translate-y-1 hover:bg-white sm:min-h-[110px] sm:p-4"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#432b20] text-yellow-300 sm:h-9 sm:w-9">
                        <Plus size={16} strokeWidth={3} />
                      </span>

                      <span className="mt-3 text-xs font-black uppercase leading-tight sm:text-sm">
                        {ingredient.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t-2 border-[#6c492f]/15 pt-7 sm:mt-9 sm:pt-8">
                <p className="text-[0.66rem] font-black uppercase tracking-[0.25em] text-[#d83b88] sm:text-xs">
                  Step 03
                </p>

                <h3 className="mt-1 text-2xl font-black uppercase sm:text-3xl">
                  Pick Your Sauce
                </h3>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {sauceOptions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSauceId(option.id)}
                      className={`min-h-[94px] rounded-[1.3rem] border-[3px] p-3 text-left transition sm:min-h-[104px] sm:p-4 ${
                        sauceId === option.id
                          ? "border-[#5d3420] bg-yellow-200 shadow-[0_5px_0_#a35f2c]"
                          : "border-[#65422d]/20 bg-white/60 hover:bg-white"
                      }`}
                    >
                      <div
                        className={`h-4 rounded-full sm:h-5 ${
                          option.type === "pink"
                            ? "bg-[#f352a0]"
                            : option.type === "orange"
                              ? "bg-[#f06e27]"
                              : "bg-[#f5cf38]"
                        }`}
                      />

                      <span className="mt-3 block text-xs font-black uppercase leading-tight sm:text-sm">
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 rounded-[1.5rem] bg-[#432b20] p-4 text-white sm:mt-9 sm:rounded-[1.7rem] sm:p-5">
                <p className="text-[0.66rem] font-black uppercase tracking-[0.22em] text-cyan-300 sm:text-xs">
                  Pro Tip
                </p>

                <p className="mt-2 text-sm font-bold leading-relaxed text-white/70">
                  Drag the handle beside a layer to reorder it. On mobile, press briefly before dragging.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
