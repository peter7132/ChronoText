import './DigitalClock.css';

interface DigitalClockProps {
    time: string;
}

export function DigitalClock({ time }: DigitalClockProps) {
    return (
        <time className="digital-clock" dateTime={time}>
            {time}
        </time>
    );
}