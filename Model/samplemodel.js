const mongoose = require('mongoose');

const modelschema = new mongoose.Schema({
    name: {type:String},
    age: {type:Number},
    city: {type:String}
}); 


const SampleModel = mongoose.model('SampleModel', modelschema);

module.exports = SampleModel;   
