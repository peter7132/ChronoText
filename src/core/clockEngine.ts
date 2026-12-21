import type { ClockTime } from '../types/clock';

export function getBaseMinutes(minutes: number): number {
    return Math.floor(minutes / 5) * 5;
}

export function getExtraMinutes(minutes: number): number {
    return minutes % 5;
}

export function toTwelveHour(hours: number): number {
    return hours % 12 || 12;
}

export function formatDigitalTime(time: ClockTime): string {
    const hours = String(time.hours).padStart(2, '0');
    const minutes = String(time.minutes).padStart(2, '0');

    return `${hours}:${minutes}`;
}

export function validateClockTime(time: ClockTime): void {
    if (!Number.isInteger(time.hours) || time.hours < 0 || time.hours > 23) {
        throw new RangeError('Hours must be an integer between 0 and 23.');
    }

    if (!Number.isInteger(time.minutes) || time.minutes < 0 || time.minutes > 59) {
        throw new RangeError('Minutes must be an integer between 0 and 59.');
    }
}