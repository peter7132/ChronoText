import { WordClock } from './components/WordClock/WordClock';
import { MinuteDots } from './components/MinuteDots/MinuteDots';
import { DigitalClock } from './components/DigitalClock/DigitalClock';
import { getClockResult } from './core/clockEngine';
import { useClock } from './hooks/useClock';
import { useSettings } from './hooks/useSettings';
import { Settings } from './components/Settings/Settings';

import './App.css';

function App() {
    const time = useClock();
    const { settings, updateSettings, resetSettings } = useSettings();
    const clock = getClockResult(time, settings.format);

    return (
        <main className="app">
            <h1>ChronoText</h1>

            <WordClock 
                activeWords={clock.activeWords} 
                activeColor={settings.activeColor}
                brightness={settings.brightness}
            />

            {settings.showMinuteDots && (
                <MinuteDots
                    extraMinutes={clock.extraMinutes}
                    activeColor={settings.activeColor}
                    brightness={settings.brightness}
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