export const successPurchase = ({ link }: { link: string }) => `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Successful Ticket Purchase</title>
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
        background-color: #f53030;
        color: #ffffff;
        padding: 7px;
        border-radius: 8px 8px 0 0;
        text-align: center;
      }
      .footer {
        margin-top: 20px;
        font-size: 0.9em;
        color: #6a6a6a;
        text-align: center;
        font-style: italic;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <h1>Finish Registration</h1>
      </div>
      <p>
        Thanks for purchasing a ticket, One more step to finish. Fill in the
        following link
      </p>
      <a href='${link}>${link}</a>
      <p>
        If you have more than one Teen fill in the details for each TEEN
        separately
      </p>
      <p>
        If you face any issues, please contact us
        <a href="https://coachbenafrica.org/contact">here</a>
      </p>
      <div class="footer">
        <p>
          This Message was sent after a successfull ticket purchase. Please fill
          in the form as soon as possible.
        </p>
      </div>
    </div>
  </body>
</html>

`;
