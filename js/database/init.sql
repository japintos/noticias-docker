-- Script de inicialización de la base de datos
-- Este archivo se ejecuta automáticamente cuando se crea el contenedor de MariaDB

-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS noticias_db;

-- Usar la base de datos
USE noticias_db;

-- Crear la tabla de noticias
CREATE TABLE IF NOT EXISTS noticias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    contenido TEXT NOT NULL,
    autor VARCHAR(100) NOT NULL,
    imagen_url VARCHAR(255) NOT NULL,
    autor_imagen VARCHAR(100),
    fecha DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Insertar datos de ejemplo (opcional)
INSERT INTO noticias (titulo, contenido, autor, imagen_url, autor_imagen) VALUES
('Bienvenido al Portal de Noticias', 'Este es el primer artículo de nuestro portal de noticias. ¡Explora y agrega tus propias noticias!', 'Administrador', '/img/ejemplo.jpg', 'Sistema'),
('Docker en Acción', 'Hemos dockerizado nuestra aplicación para facilitar el despliegue y desarrollo.', 'DevOps Team', '/img/docker.jpg', 'Docker Inc');
