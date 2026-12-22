import { describe, it, expect } from 'vitest';
import {
    LETTER_MATRIX,
    WORD_POSITIONS,
    getActiveCells
} from './letterMatrix';

describe('letterMatrix', () => {
    it('should contain 12 rows and 12 columns', () => {
        expect(LETTER_MATRIX).toHaveLength(12);

        for (const row of LETTER_MATRIX) {
            expect(row).toHaveLength(12);
        }
    });

    it('should contain valid word positions', () => {
        for (const position of Object.values(WORD_POSITIONS)) {
            expect(position.row).toBeGreaterThanOrEqual(0);
            expect(position.row).toBeLessThan(12);
            expect(position.column).toBeGreaterThanOrEqual(0);
            expect(position.length).toBeGreaterThan(0);
            expect(position.column + position.length)
                .toBeLessThanOrEqual(12);
        }
    });

    it('should activate the correct cells', () => {
        const result = getActiveCells(['HOUR_FIVE']);

        expect(result).toEqual(
            new Set(['2:6', '2:7', '2:8', '2:9', '2:10'])
        );
    });

    it('should activate no cells for empty input', () => {
        expect(getActiveCells([]).size).toBe(0);
    });

    it('should map every word to the correct letters', () => {
        const expected = {
            IT_IS: 'ES',
            IT_ARE: 'SON',
            ARTICLE_SINGULAR: 'LA',
            ARTICLE_PLURAL: 'LAS',
            HOUR_ONE: 'UNA',
            HOUR_TWO: 'DOS',
            HOUR_THREE: 'TRES',
            HOUR_FOUR: 'CUATRO',
            HOUR_FIVE: 'CINCO',
            HOUR_SIX: 'SEIS',
            HOUR_SEVEN: 'SIETE',
            HOUR_EIGHT: 'OCHO',
            HOUR_NINE: 'NUEVE',
            HOUR_TEN: 'DIEZ',
            HOUR_ELEVEN: 'ONCE',
            HOUR_TWELVE: 'DOCE',
            AND: 'Y',
            MINUS: 'MENOS',
            MINUTE_FIVE: 'CINCO',
            MINUTE_TEN: 'DIEZ',
            MINUTE_FIFTEEN: 'QUINCE',
            MINUTE_TWENTY: 'VEINTE',
            MINUTE_TWENTY_FIVE: 'VEINTICINCO',
            MINUTE_THIRTY: 'TREINTA',
            MINUTE_FORTY: 'CUARENTA',
            MINUTE_FIFTY: 'CINCUENTA',
            MINUTE_AND: 'Y',
            QUARTER: 'CUARTO',
            HALF: 'MEDIA'
        };

        for (const [word, position] of Object.entries(WORD_POSITIONS)) {
            const letters = LETTER_MATRIX[position.row].slice(
                position.column,
                position.column + position.length
            );

            expect(letters).toBe(expected[word as keyof typeof expected]);
        }
    });
});