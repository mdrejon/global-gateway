<?php

/**
 * Contact Form Handler
 * Submits inquiries to info@globalgatewayedu.net
 */

// Define the recipient email
$recipient = "info@globalgatewayedu.net";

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

    // Build the HTML email content
    $email_content = "
    <html>
    <head>
      <title>New Inquiry</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px; }
        .header { background: #007BA7; color: #fff; padding: 10px 20px; border-radius: 5px 5px 0 0; }
        .content { padding: 20px; background: #f9f9f9; }
        p { margin: 10px 0; }
        strong { color: #555; }
      </style>
    </head>
    <body>
      <div class='container'>
        <div class='header'>
          <h2>New Website Inquiry</h2>
        </div>
        <div class='content'>
          <p><strong>Name:</strong> $name</p>
          <p><strong>Email:</strong> $email</p>
          <p><strong>Phone:</strong> $phone</p>
          <p><strong>Desired Country:</strong> $country</p>
          <hr style='border: none; border-top: 1px solid #ddd; margin: 20px 0;'/>
          <p><strong>Message:</strong></p>
          <p>" . nl2br($message) . "</p>
        </div>
      </div>
    </body>
    </html>
    ";

    // Build the email headers
    // CRITICAL: The "From" address must be from your hosting domain to pass spam filters (e.g., noreply@hostdivine.com)
    $domain = isset($_SERVER['SERVER_NAME']) ? $_SERVER['SERVER_NAME'] : 'globalgatewayedu.net';
    // Strip www. if present
    $domain = preg_replace('/^www\./', '', $domain);
    $from_email = "noreply@" . $domain;

    $email_headers = "MIME-Version: 1.0\r\n";
    $email_headers .= "Content-type: text/html; charset=iso-8859-1\r\n";
    $email_headers .= "From: Global Gateway Website <$from_email>\r\n";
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
