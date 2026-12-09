import { useEffect, useState, useRef } from "react";

// onFinish is called once, when the countdown ends
export function useCountdown(onFinish: () => void) {
    const [remaining, setRemaining] = useState(0)
    const [running, setRunning] = useState(false)

    /* A ref hold a value that survives a re-render without 
    causing one when it changes */
    const endAt = useRef(0)

    // Runs whenever 'running' changes. Starts ticking when it becomes true
    useEffect(() => {
        if (!running) return

        /* setInterval works out the time left from the end time, 
        rather than subtracting 1 each tick. */
        const id = setInterval(() => {
            const timeLeft = Math.max(0, Math.ceil((endAt.current - Date.now()) / 1000))
            setRemaining(timeLeft)

            if (timeLeft === 0) {
                setRunning(false) // stops the timer
                onFinish() // allow the screen to react to the timer finish
            }
        }, 500) // check every half second to keep from skipping a number
        
        // stops the interval when the timer stops or the screen closes
        return () => clearInterval(id)
        
    }, [running])

    // begin a countdown of a given length 
    function start(seconds: number) {
        endAt.current = Date.now() + seconds * 1000
        setRemaining(seconds)
        setRunning(true) // triggers the useEffect
    }

    function stop() {
        setRunning(false)
    }

    return { remaining, running, start, stop }
}