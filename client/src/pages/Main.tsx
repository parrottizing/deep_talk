import { useState } from "react";
import Design3 from "@/components/designs/Design3";
import Design4 from "@/components/designs/Design4";
import Design5 from "@/components/designs/Design5";

type DesignId = 3 | 4 | 5;

const designs: DesignId[] = [3, 4, 5];

const getNextDesign = (currentDesign: DesignId): DesignId => {
  const currentIndex = designs.findIndex((design) => design === currentDesign);
  const nextIndex = (currentIndex + 1) % designs.length;
  return designs[nextIndex];
};

export default function Main() {
  const [currentDesign, setCurrentDesign] = useState<DesignId>(3);

  const nextDesign = getNextDesign(currentDesign);

  return (
    <div className="h-[100dvh] overflow-hidden">
      {currentDesign === 3 && (
        <Design3 onSwitchDesign={() => setCurrentDesign(nextDesign)} nextDesign={nextDesign} />
      )}
      {currentDesign === 4 && (
        <Design4 onSwitchDesign={() => setCurrentDesign(nextDesign)} nextDesign={nextDesign} />
      )}
      {currentDesign === 5 && (
        <Design5 onSwitchDesign={() => setCurrentDesign(nextDesign)} nextDesign={nextDesign} />
      )}
    </div>
  );
}
