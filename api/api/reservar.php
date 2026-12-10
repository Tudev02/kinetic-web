<?php
header('Content-Type: application/json');
$data = json_decode(file_get_contents('php://input'), true);

$pdo = new PDO('mysql:host=localhost;dbname=kinetic_studio;charset=utf8', 'root', '', [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
]);

try {
    $pdo->beginTransaction();

    $stmt = $pdo->prepare('SELECT cupos_maximos, cupos_ocupados FROM clases WHERE id = ? FOR UPDATE');
    $stmt->execute([$data['clase_id']]);
    $clase = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$clase || $clase['cupos_ocupados'] >= $clase['cupos_maximos']) {
        throw new Exception('Sin cupos disponibles');
    }

    $codigo = 'KIN-' . random_int(1000, 9999);

    $pdo->prepare('INSERT INTO reservas (clase_id, nombre_cliente, email_cliente, codigo_reserva) VALUES (?, ?, ?, ?)')
        ->execute([$data['clase_id'], $data['nombre'], $data['email'], $codigo]);

    $pdo->prepare('UPDATE clases SET cupos_ocupados = cupos_ocupados + 1 WHERE id = ?')
        ->execute([$data['clase_id']]);

    $pdo->commit();
    echo json_encode(['ok' => true, 'codigo' => $codigo]);
} catch (Exception $e) {
    $pdo->rollBack();
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => $e->getMessage()]);
}