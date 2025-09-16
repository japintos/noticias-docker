const express = require("express");
const mariadb = require("mariadb");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
app.use(express.json()); 
app.use(cors());

// Servir archivos estáticos solo en desarrollo local
if (!process.env.DB_HOST || process.env.DB_HOST === 'localhost') {
    app.use(express.static(path.join(__dirname, '..')));
}

// Configurar conexión a MariaDB
const pool = mariadb.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "1234",
    database: process.env.DB_NAME || "noticias_db",
    connectionLimit: 5
});

// Verificar conexión con la base de datos
pool.getConnection()
    .then(conn => {
        console.log("Conexión a la base de datos exitosa");
        conn.release();
    })
    .catch(err => {
        console.error("Error al conectar con la base de datos:", err);
    });

// Configuración de Multer para almacenar imágenes
const imgDir = path.join(__dirname, "img");
if (!fs.existsSync(imgDir)) {
    fs.mkdirSync(imgDir);
}
const storage = multer.diskStorage({
    destination: imgDir,
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}${path.extname(file.originalname)}`);
    }
});

const upload = multer({ storage });

// Endpoints
app.get("/health", (req, res) => {
    res.json({ status: "OK", message: "Backend funcionando correctamente" });
});

app.post("/upload", upload.single("imagen"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "No se ha subido ninguna imagen" });
    }
    const imagen_url = `/img/${req.file.filename}`;
    res.json({ imagen_url });
});

app.post("/agregar", async (req, res) => {
    const { titulo, contenido, autor, imagen_url, autor_imagen } = req.body;

    if (!titulo || !contenido || !autor || !imagen_url) {
        return res.status(400).json({ error: "Faltan campos obligatorios" });
    }

    try {
        const conn = await pool.getConnection();
        await conn.query(
            "INSERT INTO noticias (titulo, contenido, autor, imagen_url, autor_imagen) VALUES (?, ?, ?, ?, ?)",
            [titulo, contenido, autor, imagen_url, autor_imagen]
        );
        conn.release();
        res.send("Noticia agregada con éxito");
    } catch (err) {
        console.error("Error al agregar noticia:", err);
        res.status(500).send("Error al agregar la noticia");
    }
});

app.get("/noticias", async (req, res) => {
    try {
        const conn = await pool.getConnection();
        const resultados = await conn.query("SELECT * FROM noticias ORDER BY fecha DESC");
        conn.release();
        res.json(resultados);
    } catch (err) {
        console.error("Error al obtener noticias:", err);
        res.status(500).send("Error al obtener las noticias");
    }
});

app.put("/modificar/:id", async (req, res) => {
    const { titulo, contenido, autor, autor_imagen } = req.body;
    const { id } = req.params;

    if (!titulo || !contenido || !autor) {
        return res.status(400).json({ error: "Faltan campos obligatorios" });
    }

    try {
        const conn = await pool.getConnection();
        await conn.query(
            "UPDATE noticias SET titulo=?, contenido=?, autor=?, autor_imagen=? WHERE id=?",
            [titulo, contenido, autor, autor_imagen, id]
        );
        conn.release();
        res.send("Noticia modificada con éxito");
    } catch (err) {
        console.error("Error al modificar noticia:", err);
        res.status(500).send("Error al modificar la noticia");
    }
});

app.delete("/eliminar/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const conn = await pool.getConnection();
        await conn.query("DELETE FROM noticias WHERE id=?", [id]);
        conn.release();
        res.send("Noticia eliminada con éxito");
    } catch (err) {
        console.error("Error al eliminar noticia:", err);
        res.status(500).send("Error al eliminar la noticia");
    }
});

app.use("/img", express.static(path.join(__dirname, "img")));

app.listen(3000, () => console.log("Servidor corriendo en puerto 3000 🚀"));