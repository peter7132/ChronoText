import type { ClockSettings } from '../../types/settings';
import type { ClockFormat } from '../../types/clock';

import './Settings.css';

interface SettingsProps {
    settings: ClockSettings;
    onChange: (changes: Partial<ClockSettings>) => void;
    onReset: () => void;
}

export function Settings({
    settings,
    onChange,
    onReset,
}: SettingsProps) {
    return (
        <section className="settings">
            <h2>Personalización</h2>

            <label>
                Formato horario

                <select
                    value={settings.format}
                    onChange={event =>
                        onChange({
                            format: event.target.value as ClockFormat,
                        })
                    }
                >
                    <option value="natural">Natural</option>
                    <option value="direct">Directo</option>
                </select>
            </label>

            <label>
                Color de iluminación

                <input
                    type="color"
                    value={settings.activeColor}
                    onChange={event =>
                        onChange({
                            activeColor: event.target.value,
                        })
                    }
                />
            </label>

            <label>
                Brillo: {settings.brightness}%

                <input
                    type="range"
                    min={0}
                    max={100}
                    value={settings.brightness}
                    onChange={event =>
                        onChange({
                            brightness: Number(event.target.value),
                        })
                    }
                />
            </label>

            <label className="settings__checkbox">
                <input
                    type="checkbox"
                    checked={settings.showMinuteDots}
                    onChange={event =>
                        onChange({
                            showMinuteDots: event.target.checked,
                        })
                    }
                />

                Mostrar puntos
            </label>

            <label className="settings__checkbox">
                <input
                    type="checkbox"
                    checked={settings.showDigitalClock}
                    onChange={event =>
                        onChange({
                            showDigitalClock: event.target.checked,
                        })
                    }
                />

                Mostrar reloj digital
            </label>

            <button type="button" onClick={onReset}>
                Restablecer preferencias
            </button>
        </section>
    );
}