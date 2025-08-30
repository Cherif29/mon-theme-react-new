<?php
// Ajout des headers nécessaires
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("ngrok-skip-browser-warning: true");

// Connexion à MySQL (XAMPP local)
$host = "localhost";
$dbname = "monprojet_db";
$username = "root";
$password = "";

$conn = new mysqli($host, $username, $password, $dbname);
if ($conn->connect_error) {
    die(json_encode(["fulfillmentText" => "❌ Erreur de connexion à la base de données."]));
}

// Récupération de la requête JSON envoyée par Dialogflow
$input = json_decode(file_get_contents('php://input'), true);
$parameters = $input['queryResult']['parameters'] ?? [];

// Extraction des paramètres
$child_name = $parameters['child_name'] ?? '';
$atelier = $parameters['atelier'] ?? '';
$location = $parameters['location'] ?? '';
$date = $parameters['date'] ?? '';

if (empty($child_name) || empty($atelier) || empty($location) || empty($date)) {
    echo json_encode([
        "fulfillmentText" => "❗ Il manque des informations pour l'inscription. Merci de réessayer."
    ]);
    exit;
}

// Insertion dans la base de données
$stmt = $conn->prepare("INSERT INTO inscriptions (child_name, atelier, location, date_atelier) VALUES (?, ?, ?, ?)");
$stmt->bind_param("ssss", $child_name, $atelier, $location, $date);

if ($stmt->execute()) {
    $responseText = "✅ L'inscription a bien été enregistrée pour $child_name à l'atelier $atelier le $date à $location.";
} else {
    $responseText = "❌ Erreur lors de l'inscription : " . $stmt->error;
}

// Réponse envoyée à Dialogflow
echo json_encode([
    "fulfillmentText" => $responseText
]);

$stmt->close();
$conn->close();
?>
