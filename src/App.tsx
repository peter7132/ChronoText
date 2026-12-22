import { WordClock } from './components/WordClock/WordClock';
import { MinuteDots } from './components/MinuteDots/MinuteDots';
import { DigitalClock } from './components/DigitalClock/DigitalClock';
import { getClockResult } from './core/clockEngine';
import { useClock } from './hooks/useClock';

import './App.css';

function App() {
    const time = useClock();
    const clock = getClockResult(time, 'direct');

    return (
        <main className="app">
            <h1>ChronoText</h1>

            <WordClock activeWords={clock.activeWords} />

            <MinuteDots extraMinutes={clock.extraMinutes} />

            <DigitalClock time={clock.digitalTime} />
        </main>
    );
}

export default App;