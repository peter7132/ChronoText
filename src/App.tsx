import { WordClock } from './components/WordClock/WordClock';
import { MinuteDots } from './components/MinuteDots/MinuteDots';
import { DigitalClock } from './components/DigitalClock/DigitalClock';
import { getClockResult } from './core/clockEngine';
import { useClock } from './hooks/useClock';
import { useSettings } from './hooks/useSettings';
import { Settings } from './components/Settings/Settings';
import type { CSSProperties } from 'react';

import './App.css';

function App() {
    const time = useClock();
    const { settings, updateSettings, resetSettings } = useSettings();
    const clock = getClockResult(time, settings.format);

    const clockStyle = {
        '--active-color': settings.activeColor,
        '--active-brightness': settings.brightness / 100,
    } as CSSProperties;

    return (
        <main className="app" style={clockStyle}>
            <h1>ChronoText</h1>

            <WordClock 
                activeWords={clock.activeWords} 
            />

            {settings.showMinuteDots && (
                <MinuteDots
                    extraMinutes={clock.extraMinutes}
                />
            )}

            {settings.showDigitalClock && (
                <DigitalClock time={clock.digitalTime} />
            )}

            <Settings
                settings={settings}
                onChange={updateSettings}
                onReset={resetSettings}
            />
        </main>
    );
}

export default App;