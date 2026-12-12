import { useState } from "react";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";

import { patternManager } from "@/lib/patterns/definitions";

import type { PatternSettingsDrawerProps } from "./types";

function SettingsDrawer({ patternName, onSubmit }: PatternSettingsDrawerProps) {
    const [generating, setGenerating] = useState(false);

    const settingsDrawerOnSubmit = async () => {
        setGenerating(true);
        try {
            await onSubmit();
        } 
        finally {
            setGenerating(false);
        }
    }

    const DrawerTriggeContent = patternManager[patternName].components.CarouselButtonContent;
    const SettingsContent = patternManager[patternName].components.Settings;

    return (
        <Drawer swipeDirection="right">
            <DrawerTrigger render={<Button className="w-42.5 h-12.5 whitespace-normal text-wrap" variant="default" disabled={generating}/>}>
                {
                    generating?
                        <>
                            <Spinner /> {`உருவாக்குகிறது`}          
                        </>
                    :
                        <DrawerTriggeContent />
                } 
                
            </DrawerTrigger>
            <DrawerContent>
                <DrawerHeader>
                    <DrawerTitle>அமைப்புகள்</DrawerTitle>
                    <DrawerDescription>வடிவத்தின் அமைப்புகளை மாற்ற</DrawerDescription>
                </DrawerHeader>
                <SettingsContent />
                <DrawerFooter>
                    <DrawerClose render={<Button variant="default" onClick={() => settingsDrawerOnSubmit()}/>}>குறிப்பெடுத்து உருவாக்கு</DrawerClose>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    );
}

export default SettingsDrawer;