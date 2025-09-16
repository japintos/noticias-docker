# 🐳 Tutorial de Docker - Portal de Noticias

## ¿Qué es Docker?

Docker es una plataforma que permite **empaquetar aplicaciones** y sus dependencias en **contenedores** ligeros y portátiles. Es como una "caja" que contiene todo lo necesario para ejecutar tu aplicación.

## Conceptos Clave

### 🏗️ **Dockerfile**
- **Qué es**: Instrucciones para construir una imagen Docker
- **En nuestro caso**: Define cómo crear el contenedor del backend Node.js
- **Ubicación**: `Dockerfile`

### 🐙 **Docker Compose**
- **Qué es**: Herramienta para definir y ejecutar aplicaciones multi-contenedor
- **En nuestro caso**: Orquesta el servicio de base de datos
- **Ubicación**: `docker-compose.yml`

### 📦 **Imagen vs Contenedor**
- **Imagen**: Plantilla (como una clase en programación)
- **Contenedor**: Instancia ejecutándose (como un objeto)

## 🚀 Comandos Docker Esenciales

### **1. Construir y Ejecutar la Aplicación Completa**
```bash
# Construir y ejecutar todos los servicios
docker-compose up --build

# Ejecutar en segundo plano (detached)
docker-compose up -d --build
```

### **2. Gestionar Contenedores**
```bash
# Ver contenedores ejecutándose
docker ps

# Ver todos los contenedores (incluyendo parados)
docker ps -a

# Parar todos los servicios
docker-compose down

# Parar y eliminar volúmenes (¡CUIDADO! Borra la BD)
docker-compose down -v
```

### **3. Logs y Debugging**
```bash
# Ver logs de todos los servicios
docker-compose logs

# Ver logs de un servicio específico
docker-compose logs database

# Seguir logs en tiempo real
docker-compose logs -f database
```

### **4. Acceder a Contenedores**
```bash
# Acceder a la base de datos
docker-compose exec database mysql -u root -p1234 noticias_db
```

### **5. Reconstruir un Servicio**
```bash
# Reconstruir solo la base de datos
docker-compose up --build database

# Reconstruir sin cache
docker-compose build --no-cache database
```

## 🏗️ Arquitectura de Nuestra Aplicación

```
┌─────────────────┐    ┌─────────────────┐
│    Backend      │    │   Database      │
│   (Node.js)     │◄──►│   (MariaDB)     │
│   Puerto: 3000  │    │   Puerto: 3306  │
└─────────────────┘    └─────────────────┘
```

### **Servicios:**

1. **Backend (Node.js)**
   - API REST para noticias
   - Manejo de imágenes
   - Puerto: 3000

2. **Database (MariaDB)**
   - Almacena noticias
   - Puerto: 3306
   - Datos persistentes en volumen

## 🔧 Flujo de Trabajo

### **Desarrollo:**
1. Modifica código
2. `docker-compose up --build` (reconstruye automáticamente)
3. Prueba en `http://localhost`

### **Producción:**
1. `docker-compose up -d` (ejecuta en segundo plano)
2. La app está disponible en `http://localhost`

## 🎯 Ventajas de Docker

✅ **Portabilidad**: Funciona igual en Windows, Mac, Linux
✅ **Aislamiento**: No interfiere con software del sistema
✅ **Reproducibilidad**: Mismo entorno para todos los desarrolladores
✅ **Escalabilidad**: Fácil agregar más instancias
✅ **Despliegue**: Un comando para subir a producción

## 🚨 Solución de Problemas

### **Error de Conexión a BD:**
```bash
# Verificar que la BD esté corriendo
docker-compose logs database

# Reiniciar solo la BD
docker-compose restart database
```

### **Error de Puerto en Uso:**
```bash
# Ver qué está usando el puerto
netstat -ano | findstr :3306

# Cambiar puerto en docker-compose.yml
```

### **Limpiar Todo:**
```bash
# Parar y eliminar todo
docker-compose down -v

# Eliminar imágenes no usadas
docker system prune -a
```

## 📚 Próximos Pasos

1. **Networks**: Para comunicación entre contenedores
2. **Secrets**: Para manejar contraseñas
3. **Health Checks**: Para monitoreo
4. **Docker Swarm**: Para orquestación avanzada

## 🎉 ¡Felicidades!

Ahora tienes tu aplicación de noticias completamente dockerizada. Puedes:
- Compartir el código con cualquier desarrollador
- Desplegar en cualquier servidor
- Escalar fácilmente
- Mantener entornos consistentes

¡Docker te hace la vida más fácil! 🚀
