<?php

/**
 * Contact Form Handler
 * Submits inquiries to info@globalgatewayedu.net
 */

// Define the recipient email
$recipient = "sydurrahmant1@gmail.com";

// Only process POST requests
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // Get and sanitize form data
    $name = strip_tags(trim($_POST["name"]));
    $name = str_replace(array("\r", "\n"), array(" ", " "), $name);

    $email = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL);

    $phone = strip_tags(trim($_POST["phone"]));

    $country = isset($_POST["country"]) ? strip_tags(trim($_POST["country"])) : "Not specified";

    $message = trim($_POST["message"]);

    // Check that required data was sent
    if (empty($name) || empty($message) || empty($phone) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        // Redirect back with an error code
        header("Location: index.html?status=error#contact");
        exit;
    }

    // Set the email subject
    $subject = "New Inquiry from $name (Global Gateway Education)";

    // Build the email content
    $email_content = "Name: $name\n";
    $email_content .= "Email: $email\n";
    $email_content .= "Phone: $phone\n";
    $email_content .= "Desired Country: $country\n\n";
    $email_content .= "Message:\n$message\n";

    // Build the email headers
    // CRITICAL: The "From" address must be from your hosting domain to pass spam filters (e.g., noreply@hostdivine.com)
    $domain = isset($_SERVER['SERVER_NAME']) ? $_SERVER['SERVER_NAME'] : 'globalgatewayedu.net';
    // Strip www. if present
    $domain = preg_replace('/^www\./', '', $domain);
    $from_email = "noreply@" . $domain;

    $email_headers = "From: Global Gateway Website <$from_email>\r\n";
    $email_headers .= "Reply-To: $name <$email>\r\n";
    $email_headers .= "X-Mailer: PHP/" . phpversion();

    // Send the email
    if (mail($recipient, $subject, $email_content, $email_headers)) {
        // Redirect to a success page or back to the form with a success message
        header("Location: index.html?status=success#contact");
    } else {
        // Redirect back with an error code if sending failed
        header("Location: index.html?status=failed#contact");
    }
} else {
    // Not a POST request
    header("Location: index.html");
}
