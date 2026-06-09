const express = require('express');
const router = express.Router();
const { getUsers, ajouterUser, supprimerUser, modifierMotDePasse, modifierUser } = require('../controllers/userController');
// APIs del administrador.
router.get('/', getUsers);
router.post('/add', ajouterUser);
router.delete('/:id', supprimerUser);
router.put('/:id/password', modifierMotDePasse);
router.put('/:id', modifierUser);
module.exports = router;
