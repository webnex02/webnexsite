<?php
require_once "../config/db.php";

$stmt = $pdo->query(
    "SELECT name, email, message, created_at 
     FROM leads 
     ORDER BY created_at DESC"
);
$leads = $stmt->fetchAll(PDO::FETCH_ASSOC);
?>

<!DOCTYPE html>
<html>
<head>
  <title>Webnex – Leads</title>
  <style>
    body {
      font-family: Arial;
      background: #f5f5f5;
      padding: 20px;
    }
    h2 {
      margin-bottom: 20px;
    }
    .lead {
      background: #fff;
      padding: 15px;
      margin-bottom: 15px;
      border-left: 4px solid #4f46e5;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    }
    .email {
      color: #555;
      font-size: 14px;
    }
    .date {
      font-size: 12px;
      color: #888;
    }
  </style>
</head>
<body>

<h2>📩 Webnex Agency – Leads</h2>

<?php foreach ($leads as $lead): ?>
  <div class="lead">
    <strong><?= htmlspecialchars($lead["name"]) ?></strong>
    <div class="email"><?= htmlspecialchars($lead["email"]) ?></div>
    <p><?= nl2br(htmlspecialchars($lead["message"])) ?></p>
    <div class="date"><?= $lead["created_at"] ?></div>
  </div>
<?php endforeach; ?>

</body>
</html>
