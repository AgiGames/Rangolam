import Dexie, { type Table} from "dexie"
import { type Pattern, type PatternName } from "./types"

class PatternDB extends Dexie {
    patterns!: Table<Pattern, number>

    constructor() {
        super("PatternDB");

        this.version(1).stores(
            {
                patterns: "++id, patternName, settings, blob"
            }
        )
    }
    

    async addPattern(patternName: PatternName, settings: Record<string, number>, blob: Blob) {
        await this.patterns.add(
            {
                patternName: patternName,
                settings: settings,
                blob: blob
            }
        )
    }

    async editPattern(id: number, settings: Record<string, number>, blob: Blob) {
        await this.patterns.update(id, { settings: settings, blob: blob });
    }

    async getPatternsIdsFor(patternName: PatternName) {
        return await this.patterns.where('patternName').equals(patternName).primaryKeys();
    }

    async getPatternWithId(id: number) {
        return await this.patterns.where('id').equals(id).first();
    }

    async deletePatternWithId(id: number) {
        await this.patterns.delete(id);
    }
}

export const patternDB = new PatternDB();