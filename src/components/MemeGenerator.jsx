import React, { useState, useEffect } from "react";
import "./MemeGenerator.css";

export default function MemeGenerator() {
    // State for the current meme's text and image
    const [meme, setMeme] = useState({
        topText: "",
        bottomText: "",
        imageUrl: "http://i.imgflip.com/1bij.jpg" // Default image
    });

    // State to hold all meme images fetched from the API
    const [allMemes, setAllMemes] = useState([]);
    
    // --- NEW STATE for Loading and Errors ---
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        setLoading(true); // Set loading to true before the fetch
        setError(null);   // Clear any previous errors
        
        console.log("Effect ran: Fetching memes...");
        fetch("https://api.imgflip.com/get_memes")
            .then(res => {
                if (!res.ok) { // Check for a bad response (e.g., 404, 500)
                    throw new Error("Network response was not ok");
                }
                return res.json();
            })
            .then(data => {
                setAllMemes(data.data.memes);
                setLoading(false); // Set loading to false on success
            })
            .catch(err => {
                console.error("Failed to fetch memes:", err);
                setError(err.message); // Set the error message
                setLoading(false); // Set loading to false on failure
            });
    }, []);

    function getMemeImage() {
        const randomNumber = Math.floor(Math.random() * allMemes.length);
        const url = allMemes[randomNumber].url;
        setMeme(prevMeme => ({
            ...prevMeme,
            imageUrl: url
        }));
    }

    function handleChange(event) {
        const { name, value } = event.target;
        setMeme(prevMeme => ({
            ...prevMeme,
            [name]: value
        }));
    }

    // --- NEW Conditional Rendering ---
    // If loading, show a loading message
    if (loading) {
        return <p className="status-message">Loading memes, please wait...</p>
    }

    // If there's an error, show an error message
    if (error) {
        return <p className="status-message error">Error: {error}. Please try refreshing the page.</p>
    }

    // If not loading and no error, show the main component
    return (
        <div className="meme-generator">
            <div className="form">
                <input
                    type="text"
                    placeholder="Top text"
                    className="form--input"
                    name="topText"
                    value={meme.topText}
                    onChange={handleChange}
                />
                <input
                    type="text"
                    placeholder="Bottom text"
                    className="form--input"
                    name="bottomText"
                    value={meme.bottomText}
                    onChange={handleChange}
                />
                <button
                    className="form--button"
                    onClick={getMemeImage}
                >
                    Get a new meme image 🖼
                </button>
            </div>
            <div className="meme">
                <img src={meme.imageUrl} className="meme--image" alt="Meme" />
                <h2 className="meme--text top">{meme.topText}</h2>
                <h2 className="meme--text bottom">{meme.bottomText}</h2>
            </div>
        </div>
    );
}