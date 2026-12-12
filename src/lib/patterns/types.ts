import type { ComponentType } from "react";

// pattern settings props

export interface PatternSettingsProps {
    petalOrderValue: number,
    petalOrderSetValue: React.Dispatch<React.SetStateAction<number>>,

    layerOrderValue: number,
    layerOrderSetValue: React.Dispatch<React.SetStateAction<number>>,

    gridScaleValue: number,
    gridScaleSetValue: React.Dispatch<React.SetStateAction<number>>,
}

// pattern components

export interface RangoliComponents {
    Settings: ComponentType,
    CarouselButtonContent: ComponentType
}

export interface KolamComponents {
    Settings: ComponentType,
    CarouselButtonContent: ComponentType
}