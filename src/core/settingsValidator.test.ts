import { describe, it, expect } from 'vitest';
import { validateSettings } from './settingsValidator';
import { DEFAULT_SETTINGS } from '../types/settings';

describe('validateSettings', () => {
    it('returns default settings for invalid objects', () => {
        expect(validateSettings(null)).toEqual(DEFAULT_SETTINGS);
        expect(validateSettings(undefined)).toEqual(DEFAULT_SETTINGS);
        expect(validateSettings('invalid')).toEqual(DEFAULT_SETTINGS);
        expect(validateSettings([])).toEqual(DEFAULT_SETTINGS);
    });

    it('preserves valid settings', () => {
        const settings = {
            format: 'direct',
            activeColor: '#ff0000',
            brightness: 50,
            showMinuteDots: false,
            showDigitalClock: false,
        };

        expect(validateSettings(settings)).toEqual(settings);
    });

    it('fills missing properties with default values', () => {
        expect(validateSettings({
            brightness: 50,
        })).toEqual({
            ...DEFAULT_SETTINGS,
            brightness: 50,
        });
    });

    it('replaces invalid properties with default values', () => {
        expect(validateSettings({
            format: 'invalid',
            activeColor: 'red',
            brightness: 500,
            showMinuteDots: 'yes',
            showDigitalClock: 1,
        })).toEqual(DEFAULT_SETTINGS);
    });

    it('preserves valid properties when others are invalid', () => {
        expect(validateSettings({
            format: 'invalid',
            activeColor: '#ff0000',
            brightness: -10,
            showMinuteDots: false,
        })).toEqual({
            ...DEFAULT_SETTINGS,
            activeColor: '#ff0000',
            showMinuteDots: false,
        });
    });

    it.each([0, 25, 50, 75, 100])(
        'accepts brightness value %i',
        brightness => {
            expect(
                validateSettings({ brightness }).brightness
            ).toBe(brightness);
        }
    );

    it.each([-1, 101, NaN, Infinity, '50', null])(
        'rejects invalid brightness value %s',
        brightness => {
            expect(
                validateSettings({ brightness }).brightness
            ).toBe(DEFAULT_SETTINGS.brightness);
        }
    );
});