import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"

import { Download, Trash } from "lucide-react";

import { Button } from "../ui/button";
import { Redo } from "lucide-react";
import type { PatternCarouselProps } from "./types";
import SettingsDrawer from "../PatternSettingsDrawer/PatternSettingsDrawer";

import { useEffect, useState } from "react";
import { patternDB } from "@/database/PatternDB";
import { patternManager } from "@/lib/patterns/definitions";
import { useLiveQuery } from "dexie-react-hooks"

import { cn } from "cn";

function PatternCarousel({ patternName }: PatternCarouselProps) {
    const [patternSrc, setPatternSrc] = useState("");
    const [api, setApi] = useState<CarouselApi>()
    const [current, setCurrent] = useState(0)
    const [generating, setGenerating] = useState(false);
    const generator = patternManager[patternName].useGenerator();
    const regenerator = patternManager[patternName].useRegenerator();
    const settings = patternManager[patternName].useSettings();

    const patternIds = useLiveQuery(
        () => patternDB.getPatternsIdsFor(patternName),
        [patternName]
    )

    // console.log(patternIds)

    const currentPattern = useLiveQuery(
        () => {
            if (!patternIds) return undefined;
            if (current >= patternIds.length || current < 0) return;
            return patternDB.patterns.get(patternIds[current]);
        },
        [patternIds, current]
    );

    // console.log(currentPattern)

    useEffect(() => {
        loadPattern();
    }, [currentPattern])

    useEffect(() => {
        if (!api) {
            return
        }
    
        setCurrent(api.selectedScrollSnap())
    
        api.on("select", () => {
            setCurrent(api.selectedScrollSnap())
        })
    }, [api])

    async function loadPattern() {
        if (!currentPattern) return;
        
        if (patternSrc.startsWith("blob:")) {
            URL.revokeObjectURL(patternSrc);
        }
        setPatternSrc(URL.createObjectURL(currentPattern.blob));
        // console.log(current)
    }

    async function createNewPattern() {
        const imageBlob = await generator();
        patternDB.addPattern(patternName, settings, imageBlob);
    }

    async function recreatePattern(id: number) {
        setGenerating(true);
        try {
            const pattern = await patternDB.getPatternWithId(id);
            if (!pattern) return;
            // console.log(id, "hello");
            const imageBlob = await regenerator(pattern.settings)
            patternDB.editPattern(id, pattern.settings, imageBlob)
            // console.log("done")
        } finally {
            setGenerating(false)
        }
    }

    async function destroyPattern(id: number) {
        await patternDB.deletePatternWithId(id);
    }

    function downloadPattern() {
        const link = document.createElement("a");
        link.href = patternSrc;
        link.download = `${patternName}.png`;
        link.click();
    }

    return (
        <div className={cn("flex justify-center items-center w-full h-screen", generating && "opacity-40 pointer-events-none")}>
            <Carousel 
                setApi={setApi} 
                className="w-[50%]"
                opts={{
                    duration: 10,
                }}
            >
                <CarouselContent>
                    {
                        patternIds?.map(
                            (id) => (
                                patternSrc !== "" &&
                                <CarouselItem key={id} className="flex justify-center items-center" aria-disabled={generating}>
                                    {
                                        <div className="flex flex-col justify-center items-center w-100 h-full">
                                            <div className="flex flex-row justify-start w-full">
                                                <Button 
                                                    className="w-10" 
                                                    variant="outline" 
                                                    onClick={() => recreatePattern(id)}
                                                    disabled={generating}
                                                >
                                                    <Redo />
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    className="w-10"
                                                    onClick={() => downloadPattern()}
                                                >
                                                    <Download />
                                                </Button>
                                                <Button
                                                    variant="destructive"
                                                    className="w-10"
                                                    onClick={() => destroyPattern(id)}
                                                >
                                                    <Trash />
                                                </Button>
                                            </div>
                                            <img
                                                src={patternSrc}
                                                alt="Photo"
                                                className="h-[90%] w-[90%] rounded-lg object-contain"
                                            />
                                        </div>
                                    }
                                </CarouselItem>
                            )
                        )
                    }
                    <CarouselItem>
                        <div className="flex flex-col justify-center items-center w-full h-full">
                            <SettingsDrawer
                                patternName={patternName}
                                onSubmit={createNewPattern}
                            />
                        </div>
                    </CarouselItem>
                </CarouselContent>
                <CarouselPrevious disabled={generating}/>
                <CarouselNext disabled={generating}/>
            </Carousel>
        </div>
    );
}

export default PatternCarousel;