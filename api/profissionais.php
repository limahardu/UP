<?php
header('Content-Type: application/json; charset=utf-8');

$dataFile = __DIR__ . '/../data/profissionais.json';

if (!is_dir(dirname($dataFile))) {
    mkdir(dirname($dataFile), 0777, true);
}

if (!file_exists($dataFile)) {
    file_put_contents($dataFile, json_encode(['profissionais' => []], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $rawBody = file_get_contents('php://input');
    $payload = json_decode($rawBody, true);
    $profissionais = isset($payload['profissionais']) && is_array($payload['profissionais']) ? $payload['profissionais'] : [];

    file_put_contents($dataFile, json_encode(['profissionais' => $profissionais], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

    echo json_encode(['ok' => true, 'profissionais' => $profissionais]);
    exit;
}

echo file_get_contents($dataFile);
