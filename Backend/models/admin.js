const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema ({
    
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

     role: {
      type: String,
      default: "admin",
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

    timestamps: true 



},
 { timestamps: true }
);
module.exports = mongoose.model('admin', adminSchema);


