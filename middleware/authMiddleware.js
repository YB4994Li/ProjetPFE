const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // 1. Leer el header Authorization.
    const authHeader = req.header('Authorization');

    // 2. Verificar si existe el header.
    if (!authHeader) {
        return res.status(401).json({ msg: 'Acceso denegado! Falta el token.' });
    }

    try {
        // 3. Extraer el token (Bearer <TOKEN>).
        const token = authHeader.split(' ')[1];

        // 4. Verificar el token con la clave secreta.
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // 5. Guardar los datos del usuario en req para usarlos en los controladores.
        req.user = decoded; 
        
        next(); // Pasar a la ruta siguiente.
    } catch (err) {
        res.status(401).json({ msg: 'El token no es válido o ha caducado!' });
    }
};
