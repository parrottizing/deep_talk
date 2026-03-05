import { useState } from "react";
import Design3 from "@/components/designs/Design3";
import Design4 from "@/components/designs/Design4";
import Design5 from "@/components/designs/Design5";

type DesignId = 3 | 4 | 5;

const designs = [
  { id: 3 as const, label: "Design 3", component: Design3 },
  { id: 4 as const, label: "Design 4", component: Design4 },
  { id: 5 as const, label: "Design 5", component: Design5 },
];

const getNextDesign = (currentDesign: DesignId): DesignId => {
  const currentIndex = designs.findIndex((design) => design.id === currentDesign);
  const nextIndex = (currentIndex + 1) % designs.length;
  return designs[nextIndex].id;
};

export default function Main() {
  const [currentDesign, setCurrentDesign] = useState<DesignId>(3);

  const selectedDesign = designs.find((design) => design.id === currentDesign) ?? designs[0];
  const nextDesign = getNextDesign(currentDesign);
  const CurrentDesignComponent = selectedDesign.component;

  return (
    <div className="relative">
      <div className="pb-24">
        <CurrentDesignComponent />
      </div>

      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
        <div className="bg-black/85 backdrop-blur-md border border-white/10 rounded-2xl p-3 flex items-center gap-3 shadow-2xl">
          <p className="text-white text-sm font-medium whitespace-nowrap">
            {selectedDesign.label}
          </p>
          <button
            onClick={() => setCurrentDesign(nextDesign)}
            className="px-4 py-2 rounded-xl bg-white text-black text-sm font-semibold hover:bg-neutral-200 transition-colors"
          >
            Switch to Design {nextDesign}
          </button>
        </div>
      </div>
    </div>
  );
}
