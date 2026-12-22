import './MinuteDots.css';

interface MinuteDotsProps {
    extraMinutes: number;
}

export function MinuteDots({
    extraMinutes
}: MinuteDotsProps) {

    return (
        <div className="minute-dots">
            {Array.from({ length: 4 }, (_, index) => (
                <span
                    key={index}
                    className={`minute-dots__dot ${
                        index < extraMinutes
                            ? 'minute-dots__dot--active'
                            : ''
                    }`}
                />
            ))}
        </div>
    );
}