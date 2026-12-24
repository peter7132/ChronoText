import { DEFAULT_SETTINGS } from '../types/settings';
import type { ClockSettings } from '../types/settings';

export function validateSettings(value: unknown): ClockSettings {
    if (
        typeof value !== 'object' ||
        value === null ||
        Array.isArray(value)
    ) {
        return { ...DEFAULT_SETTINGS };
    }

    const data = value as Record<string, unknown>;

    return {
        format:
            data.format === 'natural' || data.format === 'direct'
                ? data.format
                : DEFAULT_SETTINGS.format,

        activeColor:
            typeof data.activeColor === 'string' &&
            /^#[0-9a-fA-F]{6}$/.test(data.activeColor)
                ? data.activeColor
                : DEFAULT_SETTINGS.activeColor,

        brightness:
            typeof data.brightness === 'number' &&
            Number.isFinite(data.brightness) &&
            data.brightness >= 0 &&
            data.brightness <= 100
                ? data.brightness
                : DEFAULT_SETTINGS.brightness,

        showMinuteDots:
            typeof data.showMinuteDots === 'boolean'
                ? data.showMinuteDots
                : DEFAULT_SETTINGS.showMinuteDots,

        showDigitalClock:
            typeof data.showDigitalClock === 'boolean'
                ? data.showDigitalClock
                : DEFAULT_SETTINGS.showDigitalClock,
    };
}