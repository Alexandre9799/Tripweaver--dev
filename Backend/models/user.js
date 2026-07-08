const mongoose = require('mongoose');

const userSchema = new mongoose.Schema ({
    
     nom: {
           type: String,
           required: true, 
          trim: true ,
     },  

     prenom: {
            type: String,
            required: true,
            trim: true
     },

     email: {
       type: String,
        required: false,
        unique: true, 
      lowercase: true 
    },  

     numeroTelephone: {
        type: String,
        required: true
   },

     motDePasse: {
       type: String,
       required: true
   
    },

     genre: {
       type: String,
       enum: ['Homme', 'Femme', 'Autre', 'Non précisé'],
       default: 'Non précisé'
    },

     situationMatrimoniale: {
      type: String,
      enum: ['Célibataire', 'En couple', 'Marié(e)', 'Non précisé'], // Restreint les choix possibles
      default: 'Non précisé'
    },

      role: {
       type: String,
       default: "user",
     },

    timestamps: true 



},
 { timestamps: true }
);
module.exports = mongoose.model('user', userSchema);