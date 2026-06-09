const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes'); 
const examRoutes = require('./routes/examRoutes');
const userRoutes = require('./routes/userRoutes');
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
// Permite que React lea los PDF desde la carpeta uploads.
app.use('/uploads', express.static('uploads'));
// Rutas de la API.
app.use('/api/auth', authRoutes); 
app.use('/api/exams', examRoutes);
app.use('/api/users', userRoutes);
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Base de datos conectada!"))
    .catch((err) => console.log("Error de base de datos:", err));
app.get('/test', (req, res) => {
    res.send("Servidor activo y respondiendo!");
});

const PORT = process.env.PORT || 5005;
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});
