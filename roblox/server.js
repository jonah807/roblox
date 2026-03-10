const express = require("express");
const cors = require("cors");

const app = express();

// Autoriser les requêtes venant de ton site (CORS)
app.use(cors());

// Autoriser le JSON dans les requêtes POST
app.use(express.json());

// Route POST pour recevoir les messages
app.post("/message", (req, res) => {
    console.log("Message reçu :", req.body);
    res.json({ status: "ok", message: "Message bien reçu par le serveur" });
});

// Lancer le serveur
app.listen(3000, () => {
    console.log("Serveur admin actif sur http://localhost:3000");
});