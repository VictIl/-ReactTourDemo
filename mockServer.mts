// mockServer.mts

import express from "express";
import cors from "cors";

const app = express();
const PORT = 4000;
// simulate variable backend latency for testing
const delay = Math.random() * 500 + 100;
app.use((req, _res, next) => {
    console.log(`[SERVER] ${req.method} ${req.originalUrl}`);
    next();
});

app.use(cors());
app.use(express.json({ limit: "35mb" }));// to support large JSON payloads (image uploads)
// async validation endpoint for checking blocked emails, used in review form
app.post("/api/validate-email", (req, res) => {
    const { value } = req.body;
    console.log(`[SERVER] Validating email: ${value}`);
    const blocked = ["bad@example.com", "taken@email.com", "spam@temp.com"];
    const isFakeDomain = value?.endsWith("@disposable.com");

    const isValid = value && !blocked.includes(value) && !isFakeDomain;
    res.json({
        valid: isValid,
        errorMessage: isValid ? undefined : "This email address is not allowed or already in use."
    });
});

// endpoint for handling auto-submitted booking form data
app.post("/api/submit-form", (req, res) => {
    console.log("[AUTO-SUBMIT] Payload received");
    if (req.headers["x-csrf-token"]) {console.log("CSRF Token:", req.headers["x-csrf-token"]);}
    console.log("Body:", req.body);
    res.json({ message: "OK" });
});
// endpoint for handling auto-submitted review form data
app.post("/api/submit-review-form", (req, res) => {
    console.log("[AUTO-SUBMIT] Payload for review received");
    console.log("Body:", req.body);
    res.json({ message: "OK" });
});
// dynamic city list based on selected country, used in booking form
app.get("/api/cities", (req, res) => {
    const { country } = req.query;
    console.log(`[SERVER] Fetching cities for country: ${country}`);
    const citiesByCountry: Record<string, string[]> = {
        USA: ["New York", "Los Angeles", "Chicago"],
        Germany: ["Berlin", "Munich", "Hamburg"],
        Japan: ["Tokyo", "Osaka", "Kyoto"]
    };

    const cities = citiesByCountry[country as string] || [];
    res.json(cities);
});
// dynamic autocomplete suggestions based on city and input query, used in booking form
app.get("/api/autocomplete-tours", (req, res) => {
    const { city, query } = req.query;
    console.log(`[SERVER] Autocomplete tours for city="${city}", query="${query}"`);

    const toursByCity: Record<string, string[]> = {
        "New York":   ["Statue of Liberty Tour", "Central Park Walk"],
        "Los Angeles": ["Hollywood Tour", "Beach Adventure"],
        "Chicago": ["Architecture Cruise", "Museum Tour"],
        "Berlin": ["Berlin Wall Tour", "City Bike Tour"],
        "Munich": ["Beer Garden Crawl", "Historic Center Tour"],
        "Hamburg": ["Harbor Cruise", "Reeperbahn Nightlife"],
        "Tokyo": ["Shibuya Crossing Walk", "Mt. Fuji Excursion"],
        "Osaka": ["Street Food Tour", "Castle Visit"],
        "Kyoto": ["Temple Hopping", "Geisha District Tour"]
    };

    const allTours = toursByCity[city as string] || [];
    const prefix = String(query || "").toLowerCase();

    const filteredTours = allTours.filter(tour =>
        tour.toLowerCase().includes(prefix)
    );
res.json(filteredTours);
  //  setTimeout(() => res.json(filteredTours), delay);
});
app.get("/api/autocomplete-all-tours", (req, res) => {
    const { query } = req.query;
    console.log(`[SERVER] Autocomplete ALL tours for query="${query}"`);

    const allTours = [
        "Statue of Liberty Tour", "Central Park Walk",
        "Hollywood Tour", "Beach Adventure",
        "Architecture Cruise", "Museum Tour",
        "Berlin Wall Tour", "City Bike Tour",
        "Beer Garden Crawl", "Historic Center Tour",
        "Harbor Cruise", "Reeperbahn Nightlife",
        "Shibuya Crossing Walk", "Mt. Fuji Excursion",
        "Street Food Tour", "Castle Visit",
        "Temple Hopping", "Geisha District Tour"
    ];

    const prefix = String(query || "").toLowerCase();

    const filteredTours = allTours.filter(tour =>
        tour.toLowerCase().startsWith(prefix)
    );

    setTimeout(() => res.json(filteredTours), delay);
});

app.use((_, res) => {
    res.status(404).json({ error: "Unknown API endpoint." });
});

app.listen(PORT, () => {
    console.log(`[MOCK SERVER] Running at http://localhost:${PORT}`);
});
