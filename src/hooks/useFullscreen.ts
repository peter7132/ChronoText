import { useEffect, useState } from 'react';

export function useFullscreen() {
    const [isFullscreen, setIsFullscreen] = useState(
        () => Boolean(document.fullscreenElement)
    );

    useEffect(() => {
        function handleFullscreenChange() {
            setIsFullscreen(
                Boolean(document.fullscreenElement)
            );
        }

        document.addEventListener(
            'fullscreenchange',
            handleFullscreenChange
        );

        return () => {
            document.removeEventListener(
                'fullscreenchange',
                handleFullscreenChange
            );
        };
    }, []);

    async function toggleFullscreen() {
        try {
            if (document.fullscreenElement) {
                await document.exitFullscreen();
            } else {
                await document.documentElement.requestFullscreen();
            }
        } catch (error) {
            console.error('Fullscreen request failed:', error);
        }
    }

    return {
        isFullscreen,
        toggleFullscreen,
    };
}