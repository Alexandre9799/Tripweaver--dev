const mongoose = require('mongoose');

const activiteSchema = new mongoose.Schema ({
   nom: {
           type: String,
           required: true, 
          trim: true ,
     },  

       type: {
           type: String,
           required: true, 
    
     },  

       heure: {
           type: String,
           required: true, 
    
     },  

       cout: {
           type: String,
           required: true, 

     },  

       description: {
           type: String,

     },  

});
module.exports = mongoose.model('activite', activiteSchema);