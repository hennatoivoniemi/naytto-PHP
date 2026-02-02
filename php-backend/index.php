<?php
header("Content-Type: application/json");

require_once __DIR__ . "/db.php";

// Haetaan action-parametri URL:sta
$action = $_GET["action"] ?? "";

// Suoritetaan oikea toiminto
switch ($action) {
    case "get_events":
        require __DIR__ . "/actions/get_events.php";
        break;

    case "get_profile":
        require __DIR__ . "/actions/get_profile.php";
        break;

    case "get_signups":
        require __DIR__ . "/actions/get_signups.php";
        break;

    case "login":
        require __DIR__ . "/actions/login.php";
        break;

    case "register":
        require __DIR__ . "/actions/register.php";
        break;

    case "save_contact":
        require __DIR__ . "/actions/save_contact.php";
        break;

    case "signup_event":
        require __DIR__ . "/actions/signup_event.php";
        break;

    case "update_profile":
        require __DIR__ . "/actions/update_profile.php";
        break;

    case "change_password":
        require __DIR__ . "/actions/change_password.php";
        break;

    case "delete_signup":
        require __DIR__ . "/actions/delete_signup.php";
        break;

    case "delete_admin_signup":
        require __DIR__ . "/actions/delete_admin_signup.php";
        break;

    case "get_admin_events":
        require __DIR__ . "/actions/get_admin_events.php";
        break;

    case "get_all_users":
        require __DIR__ . "/actions/get_all_users.php";
        break;

    case "delete_user":
        require __DIR__ . "/actions/delete_user.php";
        break;

    default:
        http_response_code(404);
        echo json_encode(["success" => false, "error" => "Tuntematon toiminto"]);
}
?>
