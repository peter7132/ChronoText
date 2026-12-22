import { useState, useEffect } from 'react';
import type { ClockTime } from '../types/clock';

function getCurrentTime(): ClockTime {
    const now = new Date();

    return {
        hours: now.getHours(),
        minutes: now.getMinutes()
    };
}

export function useClock(): ClockTime {
    const [time, setTime] = useState<ClockTime>(getCurrentTime);

    useEffect(() => {
        const intervalId = window.setInterval(() => {
            const currentTime = getCurrentTime();

            setTime(previousTime => {
                if (
                    previousTime.hours === currentTime.hours &&
                    previousTime.minutes === currentTime.minutes
                ) {
                    return previousTime;
                }

                return currentTime;
            });
        }, 1000);

        return () => window.clearInterval(intervalId);
    }, []);

    return time;
}