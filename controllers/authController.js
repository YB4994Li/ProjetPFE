const User = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

exports.register = async (req, res) => {
  try {
    const { nom, email, password, role } = req.body;
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: "Usuario ya encontrado!" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = new User({ nom, email, password: hashedPassword, role });
    await user.save();

    res.status(201).json({ msg: "Usuario registrado correctamente!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// 2. Conexión (login)
exports.login = async (req, res) => {
  console.log("API de login llamada correctamente.");
  try {
    const { email, password } = req.body;

    // 1. Verificar si el usuario existe.
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Correo electrónico incorrecto!" });

    console.log("Contraseña recibida desde React:", password);
    console.log("Contraseña guardada en MongoDB:", user.password);

    // 2. Comparar la contraseña con la versión cifrada.
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Contraseña incorrecta!" });

    // 3. Crear token JWT.
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "2d" },
    );

    res.json({
      token,
      user: { id: user._id, nom: user.nom, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
