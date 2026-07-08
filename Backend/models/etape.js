const mongoose = require('mongoose');

const etapeSchema = new mongoose.Schema ({
     jour: {
           type: number,
           required: true, 
     },

      lieu: {
           type: String,
           required: true, 
     },

      description: {
           type: String,
           required: true, 
     },


    

});
module.exports = mongoose.model('etape', etapeSchema);