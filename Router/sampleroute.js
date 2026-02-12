const express = require('express');
const {  createuser, getuser , updateUser, deleteUser } = require('../Controller/samplecontroller');

const router = express.Router();


router.post('/create', createuser)
router.put('/update/:id', updateUser)
router.get('/users', getuser);
router.delete('/delete/:id', deleteUser)

   
module.exports = router;
