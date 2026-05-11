export const contactTemplate = ({
  name,
  phone,
  email,
  message,
}: {
  name: string;
  phone: string;
  email: string;
  message: string;
}) => `
  
  <!DOCTYPE html>
  <html lang="en">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Website Inquiry</title>
      <style>
          body {
              font-family: Arial, sans-serif;
              background-color: #f4f4f4;
              margin: 0;
              padding: 20px;
              color: #333;
          }
          .container {
              background-color: #ffffff;
              padding: 20px;
              margin: 0 auto;
              max-width: 600px;
              border-radius: 8px;
              box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }
          .header {
              background-color: #FFA912;
              color: #ffffff;
              padding: 10px;
              border-radius: 8px 8px 0 0;
              text-align: center;
          }
          .content {
              padding: 20px;
          }
          .content p {
              margin: 10px 0;
          }
          .footer {
              margin-top: 20px;
              font-size: 0.9em;
              color: #555;
              text-align: center;
          }
      </style>
  </head>
  <body>
      <div class="container">
          <div class="header">
              <h1>New Website Inquiry ( Coach Ben )</h1>
          </div>
          <div class="content">
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone Number:</strong> ${phone}</p>
              <p><strong>Message:</strong></p>
              <p>${message}</p>
          </div>
          <div class="footer">
              <p>This inquiry was sent via your website contact form. Please reach out to the potential client as soon as possible.</p>
          </div>
      </div>
  </body>
  </html>
  
  `;
