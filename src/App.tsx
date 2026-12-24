import { WordClock } from './components/WordClock/WordClock';
import { MinuteDots } from './components/MinuteDots/MinuteDots';
import { DigitalClock } from './components/DigitalClock/DigitalClock';
import { getClockResult } from './core/clockEngine';
import { useClock } from './hooks/useClock';
import { useSettings } from './hooks/useSettings';
import { Settings } from './components/Settings/Settings';
import type { CSSProperties } from 'react';
import { useState } from 'react';
import { useFullscreen } from './hooks/useFullscreen';

import './App.css';

function App() {
    const time = useClock();
    const { settings, updateSettings, resetSettings } = useSettings();
    const clock = getClockResult(time, settings.format);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const { isFullscreen, toggleFullscreen } = useFullscreen();

    const clockStyle = {
        '--active-color': settings.activeColor,
        '--active-brightness': settings.brightness / 100,
    } as CSSProperties;

    return (
        <main className="app" style={clockStyle}>
            <header className="app__header">
                <h1 className="app__title">ChronoText</h1>

                <div className="app__actions">
                    {document.fullscreenEnabled && (
                        <button
                            type="button"
                            className="app__settings-button"
                            onClick={toggleFullscreen}
                        >
                            {isFullscreen
                                ? 'Salir de pantalla completa'
                                : 'Pantalla completa'}
                        </button>
                    )}

                    <button
                        type="button"
                        className="app__settings-button"
                        aria-expanded={isSettingsOpen}
                        aria-controls="clock-settings"
                        onClick={() =>
                            setIsSettingsOpen(previous => !previous)
                        }
                    >
                        {isSettingsOpen ? 'Cerrar' : 'Personalizar'}
                    </button>
                </div>
            </header>

            <section className="app__clock">
                <WordClock activeWords={clock.activeWords} />

                {settings.showMinuteDots && (
                    <MinuteDots extraMinutes={clock.extraMinutes} />
                )}

                {settings.showDigitalClock && (
                    <DigitalClock time={clock.digitalTime} />
                )}
            </section>

            {isSettingsOpen && (
                <aside
                    id="clock-settings"
                    className="app__settings"
                >
                    <Settings
                        settings={settings}
                        onChange={updateSettings}
                        onReset={resetSettings}
                    />
                </aside>
            )}

            <footer className="app__footer">
                El tiempo, en palabras.
            </footer>
        </main>
    );
}

export default App;