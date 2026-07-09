const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const admin = require('../models/admin');
const user = require('../models/user');

// connexion login
const login = async (req, res) => {
    try {
        const { email, motDePasse } = req.body;

        if (!email || !password) {
          return res.status(400).json({
            message: "Email et mot de passe obligatoires",
          });
        }

         let utilisateur = await user.findOne({ email });
         let role = 'user';

        if (!utilisateur) {
         utilisateur = await Entreprise.findOne({ email });
          role = 'entreprise';
        }

      

        if (!utilisateur) {
         return res.status(404).json({ message: "Utilisateur non trouvé avec cet email." });
        }


        const isMatch = await bcrypt.compare(motDePasse, utilisateur.motDePasse);
         if (!isMatch) {
         return res.status(400).json({ message: "Mot de passe incorrect." });
        }

        const token = jwt.sign(
         { id: utilisateur._id, role: role }, 
         process.env.JWT_SECRET, 
         { expiresIn: '1d' } 
        );

        res.status(200).json({
            message: "Connexion réussie !",
            token: token,
            utilisateur: {
            id: utilisateur._id,
             email: utilisateur.email,
            nom: utilisateur.nom || utilisateur.nomadmin, 
            role: role
         }
       });

    } catch (error) {
         res.status(500).json({ message: "Erreur lors de la connexion", erreur: error.message });
      }

};

module.exports = { loginUser };



// inscription d'user


exports.user = async (req, res) => {
    try {
    const { nom, prenom, email, motDePasse } = req.body;

     const existinguser = await user.findOne({ email });
    if (existinguser) {
      return res.status(400).json({ message: "Cet email est déjà utilisé par un utilisateur." });
    }

     const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(motDePasse, salt);

    const nouveauuser = new user({
      nom,
      prenom,
      email,
      motDePasse: hashedPassword 
    });

     await nouveauuser.save(); 
      res.status(201).json({ message: "Créateur inscrit avec succès !" });

   }  catch (error) {
  
    res.status(500).json({ message: "Erreur lors de l'inscription", erreur: error.message });
  }
};


// inscription admin


exports.admin = async (req, res) => {
    try {
    const { nom, prenom, email, motDePasse } = req.body;

     const existingadmin = await admin.findOne({ email });
    if (existingadmin) {
      return res.status(400).json({ message: "Cet email est déjà utilisé par un admin." });
    }

     const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(motDePasse, salt);

    const nouveauadmin = new admin({
      nom,
      prenom,
      email,
      motDePasse: hashedPassword 
    });

     await nouveauadmin.save(); 
      res.status(201).json({ message: "Créateur inscrit avec succès !" });

   }  catch (error) {
  
    res.status(500).json({ message: "Erreur lors de l'inscription", erreur: error.message });
  }
};
