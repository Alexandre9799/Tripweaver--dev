const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const admin = require('../models/admin');
const user = require('../models/user');

// connexion login
exports.login = async (req, res) => {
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

