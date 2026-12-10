<?php
header('Content-Type: application/json; charset=utf-8');

try {
    $pdo = new PDO('mysql:host=localhost;dbname=kinetic_studio;charset=utf8mb4', 'root', '', [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
    ]);

    $sql = "SELECT 
                c.id,
                TIME_FORMAT(c.hora_inicio, '%h:%i %p') AS hora,
                d.nombre AS tipo,
                c.nombre,
                c.coach,
                GREATEST(0, c.cupos_maximos - c.cupos_ocupados) AS cupos
            FROM clases c
            INNER JOIN disciplinas d ON c.disciplina_id = d.id
            ORDER BY c.hora_inicio ASC";

    $clases = $pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);

    // Asegurar tipos numéricos en JSON
    foreach ($clases as &$clase) {
        $clase['id'] = (int) $clase['id'];
        $clase['cupos'] = (int) $clase['cupos'];
    }

    echo json_encode(['ok' => true, 'clases' => $clases]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => $e->getMessage()]);
}