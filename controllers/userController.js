const User = require('../models/user');
const bcrypt = require('bcryptjs');

// 1. Obtener todos los usuarios. Se pueden filtrar por rol si hace falta.
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-motDePasse'); // No devolver la contraseña por seguridad.
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener los usuarios" });
  }
};

// 2. El administrador añade un usuario nuevo.
const ajouterUser = async (req, res) => {
  try {
    // 1. Recibir motDePasse desde React.
    const { nom, email, motDePasse, role } = req.body;

    const userExiste = await User.findOne({ email });
    if (userExiste) {
      console.log("⚠️ Intento de registro con correo existente:", email);
      return res.status(400).json({ message: "Este correo electrónico ya está en uso!" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(motDePasse, salt);

    // 2. Guardarlo en MongoDB con el campo password.
    const newUser = new User({
      nom,
      email,
      password: hashedPassword, // Campo usado por el modelo.
      role
    });

    await newUser.save();
    res.status(201).json({ message: "Usuario creado correctamente!", user: newUser });
  } catch (error) {
    console.error("❌ ERROR AL AÑADIR USUARIO:", error); 
    res.status(500).json({ message: "Error al registrar el usuario" });
  }
};
// 3. El administrador elimina un usuario.
const supprimerUser = async (req, res) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.status(200).json({ message: "Usuario eliminado correctamente!" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar el usuario" });
  }
};
// 4. El administrador cambia la contraseña de un usuario.
const modifierMotDePasse = async (req, res) => {
  try {
    const { id } = req.params;
    const { nouveauMotDePasse } = req.body;

    // Verificar que los datos hayan llegado desde React.
    console.log("ID recibido:", id);
    console.log("Nueva contraseña recibida:", nouveauMotDePasse);

    if (!nouveauMotDePasse) {
      return res.status(400).json({ message: "La nueva contraseña no llegó al backend!" });
    }

    // Cifrar la contraseña nueva antes de guardarla.
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(nouveauMotDePasse, salt);

    // Actualizar la base de datos.
    await User.findByIdAndUpdate(id, { password: hashedPassword });

    res.status(200).json({ message: "Contraseña cambiada correctamente!" });
  } catch (error) {
    // Este log muestra el problema en la terminal.
    console.error("❌ ERROR AL CAMBIAR LA CONTRASEÑA:", error); 
    res.status(500).json({ message: "Error al cambiar la contraseña" });
  }
};
// 5. Modificar el usuario y sus módulos.
const modifierUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { nom, email, role, modules } = req.body; 

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { nom, email, role, modules },
      { new: true } // Devolver el usuario con los datos actualizados.
    );

    res.status(200).json({ message: "Información actualizada correctamente!", user: updatedUser });
  } catch (error) {
    console.error("ERROR DE MODIFICACIÓN:", error);
    res.status(500).json({ message: "Error al modificar el usuario" });
  }
};

// Exportar los controladores.
module.exports = { getUsers, ajouterUser, supprimerUser, modifierMotDePasse, modifierUser };
