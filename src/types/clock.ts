export type ClockFormat = 'natural' | 'direct';

export interface ClockTime {
    hours: number;
    minutes: number;
}

export type ClockWord =
    | 'IT_IS'
    | 'IT_ARE'
    | 'ARTICLE_SINGULAR'
    | 'ARTICLE_PLURAL'
    | 'HOUR_ONE'
    | 'HOUR_TWO'
    | 'HOUR_THREE'
    | 'HOUR_FOUR'
    | 'HOUR_FIVE'
    | 'HOUR_SIX'
    | 'HOUR_SEVEN'
    | 'HOUR_EIGHT'
    | 'HOUR_NINE'
    | 'HOUR_TEN'
    | 'HOUR_ELEVEN'
    | 'HOUR_TWELVE'
    | 'AND'
    | 'MINUS'
    | 'MINUTE_FIVE'
    | 'MINUTE_TEN'
    | 'MINUTE_FIFTEEN'
    | 'MINUTE_TWENTY'
    | 'MINUTE_TWENTY_FIVE'
    | 'MINUTE_THIRTY'
    | 'MINUTE_FORTY'
    | 'MINUTE_FIFTY'
    | 'MINUTE_AND'
    | 'QUARTER'
    | 'HALF';

export interface ClockResult {
    activeWords: ClockWord[];
    extraMinutes: number;
    digitalTime: string;
}

export interface WordPosition {
    row: number;
    column: number;
    length: number;
}