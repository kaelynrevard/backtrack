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
        "Now streaming: Community Picks & Essential Albums — submit your favorite track below!";
    next();
});

// Serve static assets from public/
app.use(express.static("public"));

// Structured 5-song catalog array
const songs = [
    {
        id: 1,
        title: "Nights",
        artist: "Frank Ocean",
        album: "Blonde",
        year: 2016,
        genre: "Alternative R&B",
        description: "A two-part centerpiece built around a mid-song beat switch that divides the album in half.",
        image: "/images/nights.jpg"
    },
    {
        id: 2,
        title: "Let It Happen",
        artist: "Tame Impala",
        album: "Currents",
        year: 2015,
        genre: "Psychedelic Pop",
        description: "Seven-plus minutes of looping synth textures, vocoder hooks, and hypnotic percussion.",
        image: "/images/let-it-happen.jpg"
    },
    {
        id: 3,
        title: "Motion Sickness",
        artist: "Phoebe Bridgers",
        album: "Stranger in the Alps",
        year: 2017,
        genre: "Indie Rock",
        description: "Crisp guitar rhythms paired with sharp, candid songwriting.",
        image: "/images/motion-sickness.jpg"
    },
    {
        id: 4,
        title: "Everything In Its Right Place",
        artist: "Radiohead",
        album: "Kid A",
        year: 2000,
        genre: "Electronic / Art Rock",
        description: "Warm analog electric piano chords fractured into minimalist electronic loops.",
        image: "/images/kid-a.jpg"
    },
    {
        id: 5,
        title: "Ribs",
        artist: "Lorde",
        album: "Pure Heroine",
        year: 2013,
        genre: "Alt-Pop",
        description: "A slow-building reflection on growing up set over pulsing, minimalist synth chords.",
        image: "/images/ribs.jpg"
    }
];

// Home route
app.get("/", (req, res) => {
    res.render("index", {
        pageTitle: "Home",
        activePage: "home",
        featuredSongs: songs.slice(0, 3)
    });
});

// Full catalog / songs route
app.get("/songs", (req, res) => {
    res.render("songs", {
        pageTitle: "Track Catalog",
        activePage: "songs",
        songs: songs
    });
});

// About route
app.get("/about", (req, res) => {
    res.render("about", {
        pageTitle: "About BackTrack",
        activePage: "about"
    });
});

// Recommendation form GET route
app.get("/recommend", (req, res) => {
    res.render("recommend", {
        pageTitle: "Recommend a Track",
        activePage: "recommend",
        submitted: false,
        submission: null
    });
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

    const safeSubmission = {
        listenerName: escapeHTML(listenerName.trim()),
        songTitle: escapeHTML(songTitle.trim()),
        artistName: escapeHTML(artistName.trim()),
        notes: escapeHTML(notes.trim())
    };

    res.render("recommend", {
        pageTitle: "Recommendation Received",
        activePage: "recommend",
        submitted: true,
        submission: safeSubmission
    });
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