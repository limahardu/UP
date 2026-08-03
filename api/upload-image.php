<?php
header('Content-Type: application/json; charset=utf-8');

$uploadDir = __DIR__ . '/../uploads/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !isset($_FILES['image'])) {
    echo json_encode(['ok' => false, 'message' => 'Arquivo não recebido']);
    exit;
}

$file = $_FILES['image'];
if ($file['error'] !== UPLOAD_ERR_OK) {
    echo json_encode(['ok' => false, 'message' => 'Erro no upload']);
    exit;
}

$allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
if (!in_array($file['type'], $allowedTypes, true)) {
    echo json_encode(['ok' => false, 'message' => 'Tipo de imagem não permitido']);
    exit;
}

$extension = pathinfo($file['name'], PATHINFO_EXTENSION);
$filename = uniqid('prof_', true) . '.' . $extension;
$targetPath = $uploadDir . $filename;

if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
    echo json_encode(['ok' => false, 'message' => 'Falha ao salvar a imagem']);
    exit;
}

$path = '/uploads/' . $filename;
echo json_encode(['ok' => true, 'path' => $path]);
