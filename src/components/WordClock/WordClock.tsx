import type { ClockWord } from '../../types/clock';
import type { CSSProperties } from 'react';
import {
    LETTER_MATRIX,
    getActiveCells
} from '../../core/letterMatrix';

import './WordClock.css';

interface WordClockProps {
    activeWords: ClockWord[];
    activeColor: string;
    brightness: number;
}

export function WordClock({ activeWords, activeColor, brightness }: WordClockProps) {
    const activeCells = getActiveCells(activeWords);

    const clockStyle = {
        '--active-color': activeColor,
        '--active-brightness': brightness / 100,
    } as CSSProperties;

    return (
        <div className="word-clock" style={clockStyle}>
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