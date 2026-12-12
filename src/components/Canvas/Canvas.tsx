import AppSidebar from "../AppSidebar/AppSidebar";
import PatternCarousel from "../PatternCarousel/PatternCarousel";

import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import type { PatternName } from "@/database/types.ts";
import { PatternProvider } from "@/lib/patterns/context.tsx";

export function Canvas() {
  const isMobile = useIsMobile();
  const [mode, setMode] = useState<PatternName>("rangoli")

  return (
    <div style={{ paddingRight: isMobile? "2rem" : "0rem" }} className="flex flex-row">
      <AppSidebar onClickKolam={() => {setMode("kolam")}} onClickRangoli={() => {setMode("rangoli")}}/>
      <PatternProvider>
        <PatternCarousel patternName={mode} />
      </PatternProvider>
    </div>
  );
}

export default Canvas