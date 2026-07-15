const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); // Utilise les DNS de Google

const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

// 1. D'abord on charge les variables du fichier .env
dotenv.config();

// 2. Ensuite on peut lancer la connexion à la base de données
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API backend en ligne");
});

app.use("/api/auth", require("./routes/authRoutes"));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Serveur lancé sur le port ${PORT}`);
});
