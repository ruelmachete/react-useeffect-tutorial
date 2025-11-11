import React, { useState, useEffect } from "react";
import "./UseEffectCleanupDemo.css";

export default function UseEffectCleanupDemo() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        // --- The Side Effect ---
        console.log("EFFECT RAN: Setting up the timer.");
        const intervalId = setInterval(() => {
            console.log("Timer tick...");
            setCount(prevCount => prevCount + 1);
        }, 1000);

        // --- The Cleanup Function ---
        // This function is returned from the effect.
        // React will run this function when the component is about to be
        // removed (unmounted) from the screen.
        return () => {
            clearInterval(intervalId);
            console.log("CLEANUP RAN: Timer stopped. Component is unmounting.");
        };

    }, []); // Empty array means this effect runs only ONCE on mount.

    return (
        <div className="cleanup-demo">
            <h3>Timer: {count}</h3>
            <p>This timer was started by a `useEffect`. Open your console to see the logs. When you hide this component, the cleanup function will run and stop the timer.</p>
        </div>
    );
}
