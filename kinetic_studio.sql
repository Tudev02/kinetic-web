CREATE DATABASE IF NOT EXISTS kinetic_studio
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE kinetic_studio;

-- 1. Catálogo de disciplinas
CREATE TABLE disciplinas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL,
  descripcion VARCHAR(255)
) ENGINE=InnoDB;

-- 2. Horarios de clases
CREATE TABLE clases (
  id INT AUTO_INCREMENT PRIMARY KEY,
  disciplina_id INT NOT NULL,
  nombre VARCHAR(80) NOT NULL,
  coach VARCHAR(80) NOT NULL,
  fecha DATE NOT NULL,
  hora_inicio TIME NOT NULL,
  cupos_maximos INT NOT NULL DEFAULT 15,
  cupos_ocupados INT NOT NULL DEFAULT 0,
  FOREIGN KEY (disciplina_id) REFERENCES disciplinas(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 3. Reservas confirmadas
CREATE TABLE reservas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  clase_id INT NOT NULL,
  nombre_cliente VARCHAR(100) NOT NULL,
  email_cliente VARCHAR(120) NOT NULL,
  telefono VARCHAR(25) DEFAULT NULL,
  codigo_reserva VARCHAR(12) UNIQUE NOT NULL,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (clase_id) REFERENCES clases(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Datos de prueba: Disciplinas
INSERT INTO disciplinas (id, nombre, descripcion) VALUES
(1, 'HIIT', 'Intervalos metabólicos de máxima quema calórica en 45 min.'),
(2, 'Box', 'Técnica de golpeo en saco pesado + acondicionamiento core.'),
(3, 'Fuerza', 'Levantamiento funcional progresivo para potencia y resistencia.');

-- Datos de prueba: Clases (coinciden con los cupos del frontend)
INSERT INTO clases (id, disciplina_id, nombre, coach, fecha, hora_inicio, cupos_maximos, cupos_ocupados) VALUES
(1, 1, 'KINETIC BURN 45', 'Sofía M.', CURDATE(), '07:00:00', 15, 11),
(2, 2, 'HEAVY BAG CLUB', 'Mateo R.', CURDATE(), '08:30:00', 12, 10),
(3, 3, 'POWER LIFT', 'Andrés V.', CURDATE(), '18:00:00', 10, 10),
(4, 1, 'NIGHT SWEAT', 'Sofía M.', CURDATE(), '19:15:00', 15, 9);

-- Datos de prueba: Reservas iniciales
INSERT INTO reservas (clase_id, nombre_cliente, email_cliente, codigo_reserva) VALUES
(1, 'Camila Torres', 'camila@ejemplo.com', 'KIN-4821'),
(2, 'Diego Mendoza', 'diego@ejemplo.com', 'KIN-7390');