import React, { useState } from 'react';
import MemeGenerator from './components/MemeGenerator';
import UseEffectDemo from './components/UseEffectDemo';
import UseEffectCleanupDemo from './components/UseEffectCleanupDemo'; // Import the new component
import './App.css';

function App() {
  const [showCleanupDemo, setShowCleanupDemo] = useState(false);

  return (
    <div className="container">
      <header>
        <h1>Section 4: Side Effects and Data Fetching in React</h1>
        <p className="subtitle">Group 5 interactive tutorial</p>
      </header>

      <main>
        <section>
          <h2>Part 1: The Meme Generator</h2>
          <p>
            To understand why we need `useEffect`, let's first build something practical. This Meme Generator fetches real meme templates from an API and lets you place custom text on them.
          </p>
          <div className="topic">
            <h3>Key Concepts Covered:</h3>
            <ul>
              <li><strong>`useState`</strong>: To manage the form inputs, loading state, and error state.</li>
              <li><strong>Controlled Components</strong>: The input fields are tied directly to our React state.</li>
              <li><strong>Data Fetching with `useEffect`</strong>: Fetching the list of memes from an API <strong>only once</strong> when the component first loads.</li>
              <li><strong>BONUS: Loading and Error States</strong>: Showing feedback to the user during and after the API call.</li>
            </ul>
          </div>
          <p>
            <strong>To test the error state:</strong> Open `src/components/MemeGenerator.jsx` and change the URL inside the `fetch()` call to a broken address (e.g., add an "x" to `get_memesx`). Save the file and see the error message appear.
          </p>
          <MemeGenerator />
        </section>

        <section>
          <h2>Part 2: What is a "Side Effect"?</h2>
          <p>
            In React, a component's main job is to return JSX to render the UI. Anything a component does beyond that is considered a "side effect," such as fetching data, setting timers, or manually changing the DOM.
          </p>
          <p>
            Trying to perform side effects directly inside the component body is a bad idea because it runs on every render, which can cause infinite loops. `useEffect` is the hook that gives us a safe place to run side effects.
          </p>
        </section>
        
        <section>
          <h2>Part 3: The `useEffect` Dependencies Array</h2>
          <p>
            The `useEffect` hook's second argument is the <strong>dependencies array</strong>, which controls when your effect runs.
          </p>
          <div className="topic">
            <h3>The 3 Rules of the Dependencies Array:</h3>
            <ol>
              <li><strong>No Array:</strong> `useEffect(myFunction)` - Runs after <strong>every render</strong>.</li>
              <li><strong>Empty Array:</strong> `useEffect(myFunction, [])` - Runs <strong>only once</strong>, after the initial render. Perfect for setup tasks.</li>
              <li><strong>Array with Values:</strong> `useEffect(myFunction, [count])` - Runs once on mount, and then **only when a value in the array changes**.</li>
            </ol>
          </div>
          <h3>Interactive Demo: Dependencies with Values</h3>
          <p>
            This demo's effect depends on `[count]`. The API is only called when `count` changes.
          </p>
          <UseEffectDemo />
        </section>

        {/* --- NEW SECTION FOR CLEANUP --- */}
        <section>
          <h2>Part 4 (Advanced): The `useEffect` Cleanup Function</h2>
          <p>
            What happens if your side effect starts something that needs to be stopped, like a timer or a WebSocket subscription? If you don't clean it up, it can cause memory leaks and bugs!
          </p>
          <p>
            `useEffect` lets you return a function from your effect. This is the **cleanup function**. React will automatically run it when the component "unmounts" (is removed from the screen).
          </p>
          <div className="topic">
            <h3>How it Works:</h3>
            <p>
              Our demo below uses `useEffect` to start a `setInterval` timer. The effect returns a cleanup function that calls `clearInterval`. Click the button to mount/unmount the component and watch the console logs!
            </p>
          </div>
          <button className="toggle-button" onClick={() => setShowCleanupDemo(prevShow => !prevShow)}>
            {showCleanupDemo ? "Hide Cleanup Demo (Unmount)" : "Show Cleanup Demo (Mount)"}
          </button>
          
          {showCleanupDemo && <UseEffectCleanupDemo />}
        </section>
      </main>

      <footer>
        <p>Group 5 - Machete, Ruel | Santos, Angelo | Santiago, Alessandra Nicole, Cosay, Shane Anne | Marquez, Ryen Ryu</p>
      </footer>
    </div>
  );
}

export default App;