const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/admin');
const User = require('../models/user');

// connexion login
const loginUser = async (req, res) => {
  try {
    const { email, motDePasse } = req.body;

    if (!email || !motDePasse) {
      return res.status(400).json({ message: "Email et mot de passe obligatoires" });
    }

    const utilisateur = await User.findOne({ email });
    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur non trouvé avec cet email." });
    }

    const isMatch = await bcrypt.compare(motDePasse, utilisateur.motDePasse);
    if (!isMatch) {
      return res.status(400).json({ message: "Mot de passe incorrect." });
    }

    const token = jwt.sign(
      { id: utilisateur._id, role: utilisateur.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(200).json({
      message: "Connexion réussie !",
      token,
      utilisateur: {
        id: utilisateur._id,
        email: utilisateur.email,
        nom: utilisateur.nom || utilisateur.nomadmin,
        role: utilisateur.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la connexion", erreur: error.message });
  }
};

// inscription user

const registerUser = async (req, res) => {
  try {
    const { nom, prenom, email, motDePasse } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Cet email est déjà utilisé par un utilisateur." });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(motDePasse, salt);

    const nouveauUser = new User({
      nom,
      prenom,
      email,
      numeroTelephone,
      motDePasse: hashedPassword,
      genre,
      situationMatrimoniale,
      role: "user",
    });

    await nouveauUser.save();
    res.status(201).json({ message: "Créateur inscrit avec succès !" });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de l'inscription", erreur: error.message });
  }
};

const registerAdmin = async (req, res) => {
  try {
    const { nom, prenom, email, motDePasse } = req.body;

    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ message: "Cet email est déjà utilisé par un admin." });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(motDePasse, salt);

    const nouveauAdmin = new Admin({
      nom,
      prenom,
      email,
      motDePasse: hashedPassword,
    });

    await nouveauAdmin.save();
    res.status(201).json({ message: "Admin inscrit avec succès !" });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de l'inscription", erreur: error.message });
  }
};

module.exports = { loginUser, registerUser, registerAdmin };
