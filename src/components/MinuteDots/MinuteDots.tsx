import type { CSSProperties } from 'react';

import './MinuteDots.css';

interface MinuteDotsProps {
    extraMinutes: number;
    activeColor: string;
    brightness: number;
}

export function MinuteDots({
    extraMinutes,
    activeColor,
    brightness,
}: MinuteDotsProps) {
    const dotsStyle = {
        '--active-color': activeColor,
        '--active-brightness': brightness / 100,
    } as CSSProperties;

    return (
        <div className="minute-dots" style={dotsStyle}>
            {Array.from({ length: 4 }, (_, index) => (
                <span
                    key={index}
                    className={`minute-dots__dot ${
                        index < extraMinutes
                            ? 'minute-dots__dot--active'
                            : ''
                    }`}
                />
            ))}
        </div>
    );
}