const mongoose = require('mongoose');

const EfmSchema = new mongoose.Schema({
  module: { 
    type: String, 
    required: true 
  },
  annee: { 
    type: String, 
    required: true 
  },
  dateExamen: { 
    type: Date, 
    required: true 
  },
  // No se guarda el PDF completo en la base de datos para no llenarla rápido.
  // Solo se guarda el nombre del archivo donde está almacenado en el servidor.
  sujetPdf: { 
    type: String, 
    required: true 
  }, 
  correctionPdf: { 
    type: String, 
    required: true 
  },
  // Permite saber qué formador añadió este EFM.
  formateurId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Efm', EfmSchema, 'exams');
