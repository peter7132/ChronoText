import type { ClockWord } from '../../types/clock';
import {
    LETTER_MATRIX,
    getActiveCells
} from '../../core/letterMatrix';

import './WordClock.css';

interface WordClockProps {
    activeWords: ClockWord[];
}

export function WordClock({ activeWords }: WordClockProps) {
    const activeCells = getActiveCells(activeWords);

    return (
        <div className="word-clock">
            {LETTER_MATRIX.map((row, rowIndex) =>
                row.split('').map((letter, columnIndex) => {
                    const cellId = `${rowIndex}:${columnIndex}`;
                    const isActive = activeCells.has(cellId);

                    return (
                        <span
                            key={cellId}
                            className={`word-clock__letter${isActive ? ' word-clock__letter--active' : ''}`}
                        >
                            {letter}
                        </span>
                    );
                })
            )}
        </div>
    );
}