import type { ClockFormat } from './clock';

export interface ClockSettings {
    format: ClockFormat;
    activeColor: string;
    brightness: number;
    showMinuteDots: boolean;
    showDigitalClock: boolean;
}

export const DEFAULT_SETTINGS: ClockSettings = {
    format: 'direct',
    activeColor: '#fff1d5',
    brightness: 100,
    showMinuteDots: true,
    showDigitalClock: true,
};