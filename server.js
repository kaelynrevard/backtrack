import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

// Configure EJS as the view engine
app.set("view engine", "ejs");

// Helper function to safely escape HTML in visitor submissions
function escapeHTML(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

// Middleware to parse URL-encoded form submissions into req.body
app.use(express.urlencoded({ extended: false }));

// Custom request-logging middleware
app.use((req, res, next) => {
    const time = new Date().toLocaleTimeString();
    console.log(`[BackTrack] ${time} | ${req.method} ${req.path}`);
    next();
});

// Global site announcement middleware (shared across all EJS views via res.locals)
app.use((req, res, next) => {
    res.locals.siteAnnouncement =
        "Now streaming: Community Picks & Essential Albums — explore your favorites or recommend a track!";
    next();
});

// Serve static assets from public/
app.use(express.static("public"));

// Structured 5-song catalog array (matches favorites.ejs fields: title, artist, genre, rating)
const songs = [
    {
        id: 1,
        title: "Nights",
        artist: "Frank Ocean",
        album: "Blonde",
        year: 2016,
        genre: "Alternative R&B",
        rating: 5,
        description: "A two-part centerpiece built around a mid-song beat switch that divides the album in half."
    },
    {
        id: 2,
        title: "Let It Happen",
        artist: "Tame Impala",
        album: "Currents",
        year: 2015,
        genre: "Psychedelic Pop",
        rating: 5,
        description: "Seven-plus minutes of looping synth textures, vocoder hooks, and hypnotic percussion."
    },
    {
        id: 3,
        title: "Motion Sickness",
        artist: "Phoebe Bridgers",
        album: "Stranger in the Alps",
        year: 2017,
        genre: "Indie Rock",
        rating: 4.8,
        description: "Crisp guitar rhythms paired with sharp, candid songwriting."
    },
    {
        id: 4,
        title: "Everything In Its Right Place",
        artist: "Radiohead",
        album: "Kid A",
        year: 2000,
        genre: "Electronic / Art Rock",
        rating: 4.9,
        description: "Warm analog electric piano chords fractured into minimalist electronic loops."
    },
    {
        id: 5,
        title: "Ribs",
        artist: "Lorde",
        album: "Pure Heroine",
        year: 2013,
        genre: "Alt-Pop",
        rating: 5,
        description: "A slow-building reflection on growing up set over pulsing, minimalist synth chords."
    }
];

// Home route (renders about.ejs with all expected variables)
app.get("/", (req, res) => {
    res.render("about", {
        pageTitle: "Welcome to BackTrack",
        tagline: "Your personal music log & discovery hub.",
        featuredCount: songs.length
    });
});

// About route
app.get("/about", (req, res) => {
    res.render("about", {
        pageTitle: "About BackTrack",
        tagline: "Track the songs, artists, and albums you love.",
        featuredCount: songs.length
    });
});

// Favorites route (renders favorites.ejs with all expected variables)
app.get("/favorites", (req, res) => {
    res.render("favorites", {
        pageTitle: "Favorite Tracks",
        introText: "Browse our curated collection of top-rated songs and essential listens.",
        songs: songs
    });
});

// Recommendation form GET route
app.get("/recommend", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Recommend a Track | BackTrack</title>
            <link rel="stylesheet" href="/css/styles.css">
        </head>
        <body>
            <header class="site-header">
                <div class="brand">
                    <span class="brand-name">BackTrack</span>
                    <span class="brand-tagline">Your personal music log &amp; discovery hub</span>
                </div>
                <nav aria-label="Main navigation">
                    <a href="/">Home</a>
                    <a href="/about">About</a>
                    <a href="/favorites">Favorites</a>
                    <a href="/recommend">Recommend</a>
                </nav>
            </header>
            <div class="site-banner">
                <p>Now streaming: Community Picks &amp; Essential Albums — explore your favorites or recommend a track!</p>
            </div>
            <main>
                <h1>Recommend a Track</h1>
                <p>Share a song that belongs in the BackTrack catalog.</p>
                <form action="/recommend" method="POST">
                    <p>
                        <label for="listenerName">Your Name:</label><br>
                        <input type="text" id="listenerName" name="listenerName" required>
                    </p>
                    <p>
                        <label for="songTitle">Song Title:</label><br>
                        <input type="text" id="songTitle" name="songTitle" required>
                    </p>
                    <p>
                        <label for="artistName">Artist Name:</label><br>
                        <input type="text" id="artistName" name="artistName" required>
                    </p>
                    <p>
                        <label for="notes">Why do you love this track? (optional)</label><br>
                        <textarea id="notes" name="notes" rows="4"></textarea>
                    </p>
                    <button type="submit">Submit Recommendation</button>
                </form>
            </main>
            <footer class="site-footer">
                <p>&copy; 2026 BackTrack &mdash; Track the songs, artists, and albums you love.</p>
            </footer>
        </body>
        </html>
    `);
});

// Recommendation form POST route with validation & sanitization
app.post("/recommend", (req, res) => {
    const listenerName = req.body.listenerName;
    const songTitle = req.body.songTitle;
    const artistName = req.body.artistName;
    const notes = req.body.notes || "";

    if (
        typeof listenerName !== "string" ||
        typeof songTitle !== "string" ||
        typeof artistName !== "string" ||
        !listenerName.trim() ||
        !songTitle.trim() ||
        !artistName.trim()
    ) {
        return res.status(400).send("Please complete all required fields.");
    }

    const safeListener = escapeHTML(listenerName.trim());
    const safeSong = escapeHTML(songTitle.trim());
    const safeArtist = escapeHTML(artistName.trim());
    const safeNotes = escapeHTML(notes.trim());

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Recommendation Received | BackTrack</title>
            <link rel="stylesheet" href="/css/styles.css">
        </head>
        <body>
            <header class="site-header">
                <div class="brand">
                    <span class="brand-name">BackTrack</span>
                    <span class="brand-tagline">Your personal music log &amp; discovery hub</span>
                </div>
                <nav aria-label="Main navigation">
                    <a href="/">Home</a>
                    <a href="/about">About</a>
                    <a href="/favorites">Favorites</a>
                    <a href="/recommend">Recommend</a>
                </nav>
            </header>
            <main>
                <h1>Recommendation Received</h1>
                <p>Thanks, <strong>${safeListener}</strong>! We logged your pick:</p>
                <p><strong>${safeSong}</strong> by <strong>${safeArtist}</strong></p>
                ${safeNotes ? `<p><strong>Notes:</strong> ${safeNotes}</p>` : ""}
                <p><a href="/favorites">View Favorite Tracks</a> | <a href="/recommend">Submit Another</a></p>
            </main>
            <footer class="site-footer">
                <p>&copy; 2026 BackTrack &mdash; Track the songs, artists, and albums you love.</p>
            </footer>
        </body>
        </html>
    `);
});

// JSON API endpoint for songs
app.get("/api/songs", (req, res) => {
    res.json(songs);
});

// 404 fallback handler (after all normal routes)
app.use((req, res) => {
    res.status(404).render("404", {
        pageTitle: "Page Not Found"
    });
});

// Centralized 500 error-handling middleware
app.use((err, req, res, next) => {
    console.error("[Application Error]", err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).render("500", {
        pageTitle: "Something Went Wrong"
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`BackTrack server running at http://localhost:${PORT}`);
});