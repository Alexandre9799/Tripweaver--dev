const mongoose = require("mongoose");
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
  try {
    // On met le lien directement ici avec le @ du mot de passe converti en %40
    await mongoose.connect("mongodb+srv://GOSSOCOMLANALEXANDRE:9799J%40ne@cluster0.owpezsv.mongodb.net/?appName=Cluster0");
    console.log("MongoDB connecté avec succès");
  } catch (error) {
    console.error("Erreur de connexion MongoDB :", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
