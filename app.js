const express = require('express');
const data = express();
    data.use('/api', require('./Router/sampleroute'));
 

module.exports = data;