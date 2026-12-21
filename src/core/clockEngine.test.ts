import { describe, it, expect } from 'vitest';
import { getBaseMinutes, getExtraMinutes, toTwelveHour, formatDigitalTime, validateClockTime, getClockResult} from './clockEngine';
import type { ClockFormat } from '../types/clock';

describe('getBaseMinutes', () => {
    it.each([
        [0, 0],
        [4, 0],
        [5, 5],
        [9, 5],
        [15, 15],
        [29, 25],
        [30, 30],
        [34, 30],
        [35, 35],
        [43, 40],
        [55, 55],
        [59, 55]
    ])('should convert %i minutes to %i', (minutes, expected) => {
        const result = getBaseMinutes(minutes);

        expect(result).toBe(expected);
    });
});

describe('getExtraMinutes', () => {
    it.each([
        [0, 0],
        [1, 1],
        [2, 2],
        [3, 3],
        [4, 4],
        [5, 0],
        [9, 4],
        [30, 0],
        [43, 3],
        [59, 4]
    ])('should return %i minutes remainder as %i', (minutes, expected) => {
        const result = getExtraMinutes(minutes);

        expect(result).toBe(expected);
    });
});

describe('toTwelveHour', () => {
    it.each([
        [0, 12],
        [1, 1],
        [11, 11],
        [12, 12],
        [13, 1],
        [18, 6],
        [23, 11]
    ])('should convert %i hours to %i', (hours, expected) => {
        const result = toTwelveHour(hours);

        expect(result).toBe(expected);
    });
});

describe('formatDigitalTime', () => {
    it.each([
        [0, 0, '00:00'],
        [1, 5, '01:05'],
        [10, 43, '10:43'],
        [12, 0, '12:00'],
        [23, 59, '23:59']
    ])('should format %i:%i as %s', (hours, minutes, expected) => {
        expect(formatDigitalTime({ hours, minutes })).toBe(expected);
    });
});

describe('validateClockTime', () => {
    it.each([
        [-1, 0],
        [24, 0],
        [10.5, 30],
        [10, -1],
        [10, 60],
        [10, 30.5],
        [NaN, 0],
        [0, Infinity]
    ])('should reject invalid time %i:%i', (hours, minutes) => {
        expect(() => validateClockTime({ hours, minutes }))
            .toThrow(RangeError);
    });

    it.each([
        [0, 0],
        [12, 30],
        [23, 59]
    ])('should accept valid time %i:%i', (hours, minutes) => {
        expect(() => validateClockTime({ hours, minutes }))
            .not.toThrow();
    });
});

describe('getClockResult', () => {
    it('should display one o’clock in singular form', () => {
        expect(getClockResult(
            { hours: 13, minutes: 0 },
            'natural'
        )).toEqual({
            activeWords: [
                'IT_IS',
                'ARTICLE_SINGULAR',
                'HOUR_ONE'
            ],
            extraMinutes: 0,
            digitalTime: '13:00'
        });
    });

    it('should display natural format correctly', () => {
        expect(getClockResult(
            { hours: 10, minutes: 43 },
            'natural'
        )).toEqual({
            activeWords: [
                'IT_ARE',
                'ARTICLE_PLURAL',
                'HOUR_ELEVEN',
                'MINUS',
                'MINUTE_TWENTY'
            ],
            extraMinutes: 3,
            digitalTime: '10:43'
        });
    });

    it('should display direct format correctly', () => {
        expect(getClockResult(
            { hours: 5, minutes: 47 },
            'direct'
        )).toEqual({
            activeWords: [
                'IT_ARE',
                'ARTICLE_PLURAL',
                'HOUR_FIVE',
                'AND',
                'MINUTE_FORTY',
                'MINUTE_AND',
                'MINUTE_FIVE'
            ],
            extraMinutes: 2,
            digitalTime: '05:47'
        });
    });

    it('should handle midnight transition', () => {
        expect(getClockResult(
            { hours: 23, minutes: 59 },
            'natural'
        )).toEqual({
            activeWords: [
                'IT_ARE',
                'ARTICLE_PLURAL',
                'HOUR_TWELVE',
                'MINUS',
                'MINUTE_FIVE'
            ],
            extraMinutes: 4,
            digitalTime: '23:59'
        });
    });

    it('should reject invalid input', () => {
        expect(() => getClockResult(
            { hours: 24, minutes: 0 },
            'natural'
        )).toThrow(RangeError);
    });
});

describe('clock engine coverage', () => {
    const formats: ClockFormat[] = ['natural', 'direct'];

    it.each(formats)('should process every minute in %s format', (format) => {
        for (let hours = 0; hours < 24; hours++) {
            for (let minutes = 0; minutes < 60; minutes++) {
                const result = getClockResult(
                    { hours, minutes },
                    format
                );

                expect(result.activeWords.length)
                    .toBeGreaterThanOrEqual(3);

                expect(result.activeWords)
                    .not.toContain(undefined);

                expect(result.extraMinutes)
                    .toBeGreaterThanOrEqual(0);

                expect(result.extraMinutes)
                    .toBeLessThanOrEqual(4);

                expect(result.digitalTime).toBe(
                    `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
                );
            }
        }
    });
});