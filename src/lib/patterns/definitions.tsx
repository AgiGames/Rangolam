import type { KolamComponents, RangoliComponents } from "./types";

import NumberInput from "@/components/NumberInput/NumberInput";
import { Plus } from "lucide-react";
import { usePatternSettings } from "./context";

// components

const rangoliComponents: RangoliComponents = {
    Settings: () => {
                const { petalOrderValue, petalOrderSetValue, layerOrderValue, layerOrderSetValue } = usePatternSettings();
                return (
                    <div className="flex flex-col gap-2 p-4">
                        {
                            <>
                                <NumberInput
                                    min={0}
                                    max={50}
                                    step={1}
                                    value={petalOrderValue}
                                    setValue={petalOrderSetValue}
                                >
                                    இதழின் வரிசை
                                </NumberInput>
                                <NumberInput
                                    min={0}
                                    max={50}
                                    step={1}
                                    value={layerOrderValue}
                                    setValue={layerOrderSetValue}
                                >
                                    அடுக்குகளின் வரிசை
                                </NumberInput>
                            </>
                        }
                    </div>
                );
    },
    CarouselButtonContent: () => (
        <>
            <Plus /> {'ரங்கோலிகள் உருவாக்குக'}
        </>
    )

}

const kolamComponents: KolamComponents = {

    Settings: () => {
                const { gridScaleValue, gridScaleSetValue } = usePatternSettings()
                return (
                    <div className="flex flex-col gap-2 p-4">
                        {
                            <>
                                <NumberInput
                                    min={0}
                                    max={50}
                                    step={1}
                                    value={gridScaleValue}
                                    setValue={gridScaleSetValue}
                                >
                                    புல்லிகளின் வரிசை
                                </NumberInput>
                            </>
                        }
                    </div>
                );
    },
    CarouselButtonContent: () => (
        <>
            <Plus /> {'கோலங்கள் உருவாக்குக'}
        </>
    )

}

export const patternManager = {
    "rangoli": {
        components: rangoliComponents,
        useGenerator: () => {
            const { layerOrderValue, petalOrderValue } = usePatternSettings();

            return async () => {
                const response = await fetch(
                    'https://agigames-rangolam-fast-api.hf.space/rangoli',
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(
                            {
                                layerOrder: layerOrderValue,
                                petalOrder: petalOrderValue,
                            }
                        )
                    }
                )

                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`);
                }

                return await response.blob();
            }
        },
        useRegenerator: () => {
            return async ({ petalOrderValue, layerOrderValue }: Record<string, number>) => {
                const response = await fetch(
                    'https://agigames-rangolam-fast-api.hf.space/rangoli',
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(
                            {
                                layerOrder: layerOrderValue,
                                petalOrder: petalOrderValue,
                            }
                        )
                    }
                )

                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`);
                }

                return await response.blob();
            }
        },
        useSettings: () => {
            const { layerOrderValue, petalOrderValue } = usePatternSettings();
            return {
                layerOrderValue: layerOrderValue, 
                petalOrderValue: petalOrderValue
            }
        }
    },
    "kolam": {
        components: kolamComponents,
        useGenerator: () => {
            const { gridScaleValue } = usePatternSettings();

            return async () => {
                const response = await fetch(
                    'https://agigames-rangolam-fast-api.hf.space/kolam',
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(
                            {
                                gridOrder: gridScaleValue,
                            }
                        )
                    }
                )

                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`);
                }

                return await response.blob();
            }
        },
        useRegenerator: () => {
            return async ({ gridScaleValue }: Record<string, number>) => {
                const response = await fetch(
                    'https://agigames-rangolam-fast-api.hf.space/kolam',
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(
                            {
                                gridOrder: gridScaleValue,
                            }
                        )
                    }
                )

                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`);
                }

                return await response.blob();
            }
        },
        useSettings: () => {
            const { gridScaleValue } = usePatternSettings();
            return {
                gridScaleValue: gridScaleValue
            }
        }
    }
}