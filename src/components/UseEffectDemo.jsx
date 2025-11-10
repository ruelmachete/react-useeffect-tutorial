import React, { useState, useEffect } from "react";
import "./UseEffectDemo.css";

export default function UseEffectDemo() {
    const [count, setCount] = useState(1);
    const [starWarsData, setStarWarsData] = useState({});
    const [effectRunCount, setEffectRunCount] = useState(0);

    // This useEffect runs every time the component renders
    // because it has NO dependency array.
    useEffect(function() {
        console.log("Effect ran: Fetching SW character", count);
        setEffectRunCount(prevCount => prevCount + 1);

        fetch(`https://swapi.dev/api/people/${count}`)
            .then(res => res.json())
            .then(data => setStarWarsData(data));
    }, [count]); // <-- The dependency array

    return (
        <div className="useEffect-demo">
            <h3>Current Star Wars Character ID: {count}</h3>
            <button onClick={() => setCount(prevCount => prevCount + 1)}>
                Fetch Next Character
            </button>
            <p className="run-count">The useEffect has run {effectRunCount} times.</p>
            <h4>Data for Character {count}:</h4>
            <pre>{JSON.stringify(starWarsData, null, 2)}</pre>
        </div>
    );
}