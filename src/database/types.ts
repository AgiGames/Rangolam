export type PatternName = "kolam" | "rangoli"

export interface Pattern {
    id?: number,
    patternName: PatternName,
    settings: Record<string, number>,
    blob: Blob
}