<?php
// contact.php
header('Content-Type: application/json');

// Configuration
 $destinataire = "bbd@yahoo.fr"; // Mettez votre email ici
 $subject_env = "Nouveau contact depuis le site BBD";

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    
    // Récupération des données JSON envoyées par fetch
    $input = json_decode(file_get_contents('php://input'), true);
    
    $name = htmlspecialchars(strip_tags($input['name'] ?? ''));
    $email = filter_var($input['email'] ?? '', FILTER_SANITIZE_EMAIL);
    $subject = htmlspecialchars(strip_tags($input['subject'] ?? 'Contact'));
    $message = htmlspecialchars(strip_tags($input['message'] ?? ''));

    // Validation basique
    if (empty($name) || empty($email) || empty($message)) {
        echo json_encode(['success' => false, 'message' => 'Tous les champs sont requis.']);
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['success' => false, 'message' => 'Email invalide.']);
        exit;
    }

    // Construction de l'email
    $headers = "From: $name <$email>\r\n";
    $headers .= "Reply-To: $email\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

    $body = "Nom: $name\n";
    $body .= "Email: $email\n";
    $body .= "Sujet: $subject\n\n";
    $body .= "Message:\n$message";

    // Envoi
    if (mail($destinataire, $subject_env, $body, $headers)) {
        echo json_encode(['success' => true, 'message' => 'Email envoyé avec succès.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Erreur lors de l\'envoi de l\'email.']);
    }

} else {
    echo json_encode(['success' => false, 'message' => 'Méthode non autorisée.']);
}
?>
