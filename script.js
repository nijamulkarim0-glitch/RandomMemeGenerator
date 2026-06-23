// ==========================
// SELECT ELEMENTS
// ==========================

const memeImage = document.getElementById("meme-image");

// Interval reference
let memeInterval;

// Time between meme changes
const INTERVAL_TIME = 3000; // 3 seconds

// ==========================
// FETCH RANDOM MEME
// ==========================

async function fetchMeme() {

    try {

        const response = await fetch(
            "https://meme-api.com/gimme"
        );

        const json = await response.json();

        // Extract meme image URL
        memeImage.src = json.url;

    } catch (error) {

        console.error(
            "Failed to fetch meme:",
            error
        );
    }
}

// ==========================
// START AUTO ROTATION
// ==========================

function startMemeRotation() {

    // Prevent multiple intervals
    if (memeInterval) return;

    memeInterval = setInterval(() => {
        fetchMeme();
    }, INTERVAL_TIME);
}

// ==========================
// STOP AUTO ROTATION
// ==========================

function stopMemeRotation() {

    clearInterval(memeInterval);

    memeInterval = null;
}

// ==========================
// HOVER EVENTS
// ==========================

// Pause when mouse enters image
memeImage.addEventListener(
    "mouseenter",
    stopMemeRotation
);

// Resume when mouse leaves image
memeImage.addEventListener(
    "mouseleave",
    startMemeRotation
);

// ==========================
// INITIAL LOAD
// ==========================

// Load first meme immediately
fetchMeme();

// Start slideshow
startMemeRotation();
