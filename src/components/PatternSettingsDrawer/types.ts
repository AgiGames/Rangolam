import type { PatternName } from "@/database/types";

export interface PatternSettingsDrawerProps {
    patternName: PatternName,
    onSubmit: CallableFunction,
}