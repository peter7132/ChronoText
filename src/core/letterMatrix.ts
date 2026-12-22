import type { ClockWord, WordPosition } from '../types/clock';

export const LETTER_MATRIX = [
    'ESONXLASXUNA',
    'DOSTRESXXXXX',
    'CUATROCINCOX',
    'SEISXSIETEXX',
    'OCHONUEVEXXX',
    'DIEZONCEDOCE',
    'YMENOSVEINTE',
    'QUINCECUARTO',
    'TREINTAMEDIA',
    'CUARENTADIEZ',
    'CINCUENTAXYX',
    'VEINTICINCOX'
] as const;

export const WORD_POSITIONS: Readonly<Record<ClockWord, WordPosition>> = {
    IT_IS:              { row: 0, column: 0, length: 2 },
    IT_ARE:             { row: 0, column: 1, length: 3 },
    ARTICLE_SINGULAR:   { row: 0, column: 5, length: 2 },
    ARTICLE_PLURAL:     { row: 0, column: 5, length: 3 },

    HOUR_ONE:           { row: 0, column: 9, length: 3 },
    HOUR_TWO:           { row: 1, column: 0, length: 3 },
    HOUR_THREE:         { row: 1, column: 3, length: 4 },
    HOUR_FOUR:          { row: 2, column: 0, length: 6 },
    HOUR_FIVE:          { row: 2, column: 6, length: 5 },
    HOUR_SIX:           { row: 3, column: 0, length: 4 },
    HOUR_SEVEN:         { row: 3, column: 5, length: 5 },
    HOUR_EIGHT:         { row: 4, column: 0, length: 4 },
    HOUR_NINE:          { row: 4, column: 4, length: 5 },
    HOUR_TEN:           { row: 5, column: 0, length: 4 },
    HOUR_ELEVEN:        { row: 5, column: 4, length: 4 },
    HOUR_TWELVE:        { row: 5, column: 8, length: 4 },

    AND:                { row: 6, column: 0, length: 1 },
    MINUS:              { row: 6, column: 1, length: 5 },

    MINUTE_FIVE:        { row: 11, column: 6, length: 5 },
    MINUTE_TEN:         { row: 9, column: 8, length: 4 },
    MINUTE_FIFTEEN:     { row: 7, column: 0, length: 6 },
    MINUTE_TWENTY:      { row: 6, column: 6, length: 6 },
    MINUTE_TWENTY_FIVE: { row: 11, column: 0, length: 11 },
    MINUTE_THIRTY:      { row: 8, column: 0, length: 7 },
    MINUTE_FORTY:       { row: 9, column: 0, length: 8 },
    MINUTE_FIFTY:       { row: 10, column: 0, length: 9 },
    MINUTE_AND:         { row: 10, column: 10, length: 1 },

    QUARTER:            { row: 7, column: 6, length: 6 },
    HALF:               { row: 8, column: 7, length: 5 }
};

export function getActiveCells(
    activeWords: ClockWord[]
): Set<string> {
    const activeCells = new Set<string>();

    for (const word of activeWords) {
        const position = WORD_POSITIONS[word];

        for (let i = 0; i < position.length; i++) {
            const column = position.column + i;

            activeCells.add(`${position.row}:${column}`);
        }
    }

    return activeCells;
}