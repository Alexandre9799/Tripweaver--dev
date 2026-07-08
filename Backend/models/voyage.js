const mongoose = require('mongoose');

const voyageSchema = new mongoose.Schema ({
     destination: {
           type: string,
           required: true, 
     },

     datedepart: {
           type: date,
           required: true, 
      },

     dateretour: {
           type: date,
           required: true, 
      },

     budgetestime: {
           type: string,
           required: true, 
      },

     statut: {
           type: string,
           required: true, 
      },

});

module.exports = mongoose.model('voyage', voyageSchema);