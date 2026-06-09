const express = require('express');
const router = express.Router();
const multer = require('multer');
const { ajouterEfm, getEfms ,supprimerEfm} = require('../controllers/examController');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// Obtener los EFM.
router.get('/', getEfms);

// Añadir un EFM.
router.post('/add', upload.fields([
  { name: 'sujetFile', maxCount: 1 }, 
  { name: 'correctionFile', maxCount: 1 }
]), ajouterEfm);
router.delete('/:id', supprimerEfm);
module.exports = router;
