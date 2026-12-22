import { useEffect, useState } from 'react';
import { DEFAULT_SETTINGS } from '../types/settings';
import type { ClockSettings } from '../types/settings';

const STORAGE_KEY = 'chronotext-settings';

function loadSettings(): ClockSettings {
    try {
        const storedSettings = localStorage.getItem(STORAGE_KEY);

        if (!storedSettings) {
            return { ...DEFAULT_SETTINGS };
        }

        return {
            ...DEFAULT_SETTINGS,
            ...JSON.parse(storedSettings),
        };
    } catch {
        return { ...DEFAULT_SETTINGS };
    }
}

export function useSettings() {
    const [settings, setSettings] =
        useState<ClockSettings>(loadSettings);

    useEffect(() => {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(settings)
        );
    }, [settings]);

    function updateSettings(changes: Partial<ClockSettings>) {
        setSettings(previousSettings => ({
            ...previousSettings,
            ...changes,
        }));
    }

    function resetSettings() {
        setSettings({ ...DEFAULT_SETTINGS });
    }

    return {
        settings,
        updateSettings,
        resetSettings,
    };
}