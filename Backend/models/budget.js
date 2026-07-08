const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema ({
      montantprevu: {
           type: String,
           required: true, 
     },  

       montantdepense: {
           type: String,
           required: true, 
       
     },  

       montantrestant: {
           type: String,
           required: true, 
        
     },  
    

});
module.exports = mongoose.model('budget', budgetSchema);