const Efm = require('../models/efm');

const ajouterEfm = async (req, res) => {
  try {
    const { module, annee, dateExamen, formateurId } = req.body;
    const sujetPdf = req.files['sujetFile'][0].filename;
    const correctionPdf = req.files['correctionFile'][0].filename;

    const nouvelEfm = new Efm({
      module,
      annee,
      dateExamen,
      sujetPdf,
      correctionPdf,
      formateurId
    });

    await nouvelEfm.save();
    res.status(201).json({ msg: "EFM añadido correctamente!", efm: nouvelEfm });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al registrar el EFM" });
  }
};

const getEfms = async (req, res) => {
  try {
    const efms = await Efm.find().populate('formateurId', 'nom'); 
    res.status(200).json(efms);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener los EFM" });
  }
};
const fs = require('fs');
const path = require('path');

// Funciones anteriores: ajouterEfm y getEfms.

// Elimina un EFM y sus PDF.
const supprimerEfm = async (req, res) => {
  try {
    const { id } = req.params;
    
    // 1. Buscar el EFM en MongoDB para obtener los nombres de sus PDF.
    const efm = await Efm.findById(id);
    if (!efm) {
      return res.status(404).json({ message: "EFM no encontrado!" });
    }

    // 2. Eliminar el PDF del enunciado desde la carpeta uploads.
    if (efm.sujetPdf) {
      const sujetPath = path.join(__dirname, '../uploads', efm.sujetPdf);
      if (fs.existsSync(sujetPath)) fs.unlinkSync(sujetPath); // Eliminarlo si existe.
    }

    // 3. Eliminar el PDF de corrección desde la carpeta uploads.
    if (efm.correctionPdf) {
      const correctionPath = path.join(__dirname, '../uploads', efm.correctionPdf);
      if (fs.existsSync(correctionPath)) fs.unlinkSync(correctionPath);
    }

    // 4. Eliminar los datos desde MongoDB.
    await Efm.findByIdAndDelete(id);

    res.status(200).json({ message: "El EFM y sus PDF se eliminaron correctamente!" });
  } catch (error) {
    console.error("Error al eliminar el EFM:", error);
    res.status(500).json({ message: "Error del servidor" });
  }
};

// Exportar los controladores.
module.exports = { ajouterEfm, getEfms, supprimerEfm };
