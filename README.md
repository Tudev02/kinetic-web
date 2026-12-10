# ⚡ KINETIC Studio — Sistema Web de Reservas & Identidad Visual

Aplicación web interactiva y campaña visual desarrollada para **KINETIC Studio**, un estudio boutique de entrenamiento funcional (HIIT, Box y Fuerza). El proyecto integra identidad de marca, diseño UI/UX y un motor funcional de reservas con control de cupos en tiempo real.

---

## 🚀 Características principales

- **Filtrado dinámico:** Visualización instantánea de horarios por disciplina (`Todas`, `HIIT`, `Box`, `Fuerza`) sin recargar la página.
- **Control de cupos transaccional:** Validación en servidor mediante transacciones SQL (`FOR UPDATE`) para evitar sobreventa de plazas y generación automática de códigos de acceso (`KIN-XXXX`).
- **Modo respaldo (Demo):** Si se ejecuta sin servidor PHP activo, el frontend opera con datos locales simulados.
- **Identidad visual 360°:** Logotipo vectorial en capas, interfaz *dark mode* de alto contraste (`#0D0D0F` + `#CCFF00`) y piezas promocionales adaptadas a redes sociales.

---

## 🛠️ Stack tecnológico

- **Frontend:** HTML5 semántico, CSS3 (Grid / Flexbox / Variables), JavaScript (ES6+ / Fetch API).
- **Backend & Datos:** PHP 8 (PDO) y MySQL (`InnoDB`).
- **Diseño & Branding:** Figma (UI/UX), Adobe Illustrator (SVG), Canva y CapCut.

---

## 📁 Estructura del proyecto

```text
kinetic-web/
├── api/
│   └── api/
│       ├── listar.php       # Endpoint GET para consultar clases y cupos disponibles
│       └── reservar.php     # Endpoint POST con transacción SQL para registrar reservas
├── estilos/
│   └── style.css            # Hoja de estilos y tokens visuales
├── img/
│   ├── gemini-svg.svg       # Logotipo vectorial en capas
│   └── Portada.jpeg         # Imagen principal del Hero
├── js/
│   └── app.js               # Lógica de filtros, modal y consumo de API
├── index.html               # Estructura principal de la aplicación
└── kinetic_studio.sql       # Script de creación de tablas y datos de prueba
