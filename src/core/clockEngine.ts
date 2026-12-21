import type { ClockTime, ClockWord, ClockFormat, ClockResult } from '../types/clock';

const HOUR_WORDS: Readonly<Record<number, ClockWord>> = {
    1: 'HOUR_ONE',
    2: 'HOUR_TWO',
    3: 'HOUR_THREE',
    4: 'HOUR_FOUR',
    5: 'HOUR_FIVE',
    6: 'HOUR_SIX',
    7: 'HOUR_SEVEN',
    8: 'HOUR_EIGHT',
    9: 'HOUR_NINE',
    10: 'HOUR_TEN',
    11: 'HOUR_ELEVEN',
    12: 'HOUR_TWELVE'
};

const DIRECT_MINUTE_WORDS: Readonly<Record<number, ClockWord[]>> = {
    0: [],
    5: ['AND', 'MINUTE_FIVE'],
    10: ['AND', 'MINUTE_TEN'],
    15: ['AND', 'MINUTE_FIFTEEN'],
    20: ['AND', 'MINUTE_TWENTY'],
    25: ['AND', 'MINUTE_TWENTY_FIVE'],
    30: ['AND', 'MINUTE_THIRTY'],
    35: ['AND', 'MINUTE_THIRTY', 'MINUTE_AND', 'MINUTE_FIVE'],
    40: ['AND', 'MINUTE_FORTY'],
    45: ['AND', 'MINUTE_FORTY', 'MINUTE_AND', 'MINUTE_FIVE'],
    50: ['AND', 'MINUTE_FIFTY'],
    55: ['AND', 'MINUTE_FIFTY', 'MINUTE_AND', 'MINUTE_FIVE']
};

const NATURAL_MINUTE_WORDS: Readonly<Record<number, ClockWord[]>> = {
    0: [],
    5: ['AND', 'MINUTE_FIVE'],
    10: ['AND', 'MINUTE_TEN'],
    15: ['AND', 'QUARTER'],
    20: ['AND', 'MINUTE_TWENTY'],
    25: ['AND', 'MINUTE_TWENTY_FIVE'],
    30: ['AND', 'HALF'],
    35: ['MINUS', 'MINUTE_TWENTY_FIVE'],
    40: ['MINUS', 'MINUTE_TWENTY'],
    45: ['MINUS', 'QUARTER'],
    50: ['MINUS', 'MINUTE_TEN'],
    55: ['MINUS', 'MINUTE_FIVE']
};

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

export function getHourWords(hours: number): ClockWord[] {
    const hour = toTwelveHour(hours);

    if (hour === 1) {
        return [
            'IT_IS',
            'ARTICLE_SINGULAR',
            HOUR_WORDS[hour]
        ];
    }

    return [
        'IT_ARE',
        'ARTICLE_PLURAL',
        HOUR_WORDS[hour]
    ];
}

export function getMinuteWords(
    minutes: number,
    format: ClockFormat
): ClockWord[] {
    const baseMinutes = getBaseMinutes(minutes);

    const minuteWords = format === 'natural'
        ? NATURAL_MINUTE_WORDS
        : DIRECT_MINUTE_WORDS;

    return [...minuteWords[baseMinutes]];
}

export function getDisplayHour(
    time: ClockTime,
    format: ClockFormat
): number {
    const baseMinutes = getBaseMinutes(time.minutes);

    if (format === 'natural' && baseMinutes > 30) {
        return (time.hours + 1) % 24;
    }

    return time.hours;
}

export function getClockResult(
    time: ClockTime,
    format: ClockFormat
): ClockResult {
    validateClockTime(time);

    const displayHour = getDisplayHour(time, format);

    const hourWords = getHourWords(displayHour);
    const minuteWords = getMinuteWords(time.minutes, format);

    return {
        activeWords: [...hourWords, ...minuteWords],
        extraMinutes: getExtraMinutes(time.minutes),
        digitalTime: formatDigitalTime(time)
    };
}