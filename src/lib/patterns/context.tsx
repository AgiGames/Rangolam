import { createContext, useContext, useState } from "react";
import type { PatternSettingsProps } from "./types";

const PatternContext = createContext<PatternSettingsProps | undefined>(undefined);

export function PatternProvider({ children }: { children: React.ReactNode }) {
    const [gridScaleValue, gridScaleSetValue] = useState(5);
    const [petalOrderValue, petalOrderSetValue] = useState(5);
    const [layerOrderValue, layerOrderSetValue] = useState(5);

    return (
        <PatternContext.Provider value={
                {
                    gridScaleValue, gridScaleSetValue, petalOrderValue, petalOrderSetValue, layerOrderValue, layerOrderSetValue
                }
            }
        >
            {children}
        </PatternContext.Provider>
    )
}

export function usePatternSettings() {
    const patternContext = useContext(PatternContext);

    if (!patternContext) {
        throw new Error("usePatternSettings must be used inside PatternProvider.");
    }

    return patternContext
}