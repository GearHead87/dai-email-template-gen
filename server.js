const express = require('express');
const app = express();
const port = 3010;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Email Signature Generator</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          max-width: 800px;
          margin: 50px auto;
          padding: 20px;
        }
        .form-group {
          margin-bottom: 15px;
        }
        label {
          display: block;
          margin-bottom: 5px;
          font-weight: bold;
        }
        input {
          width: 100%;
          padding: 8px;
          border: 1px solid #ddd;
          border-radius: 4px;
          box-sizing: border-box;
        }
        button {
          background-color: #4CAF50;
          color: white;
          padding: 10px 20px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 16px;
        }
        button:hover {
          background-color: #45a049;
        }
        .signature-output {
          margin-top: 30px;
          padding: 20px;
          border: 1px solid #ddd;
          border-radius: 4px;
          background-color: #f9f9f9;
        }
      </style>
    </head>
    <body>
      <h1>Email Signature Generator</h1>
      <form method="POST" action="/generate">
        <div class="form-group">
          <label for="name">Name:</label>
          <input type="text" id="name" name="name" required>
        </div>
        <div class="form-group">
          <label for="position">Position:</label>
          <input type="text" id="position" name="position" required>
        </div>
        <div class="form-group">
          <label for="email">Email:</label>
          <input type="email" id="email" name="email" required>
        </div>
        <div class="form-group">
          <label for="phone">Phone Number:</label>
          <input type="tel" id="phone" name="phone" required>
        </div>
        <button type="submit">Generate Signature</button>
      </form>
    </body>
    </html>
  `);
});

app.post('/generate', (req, res) => {
  const { name, position, email, phone } = req.body;
  
  const signature = `
    <div>
      <span style="font-size: 11pt; font-family: Arial, sans-serif; color: #000000; font-weight: 700; text-decoration: underline;">${name}</span>
      <br>
      <span style="font-size: 11pt; font-family: Arial, sans-serif; color: #000000; font-weight: 700;">${position}</span>
      <br>
      <a href="mailto:${email}" style="text-decoration: none;">
        <span style="font-size: 11pt; font-family: Arial, sans-serif; color: #1155cc; text-decoration: underline;">${email}</span>
      </a>
      <span style="font-size: 11pt; font-family: Arial, sans-serif; color: #000000;"> | ${phone}</span>
      <br>
      <span style="border: none; display: inline-block; overflow: hidden; width: 247px; height: 64px">
        <img src="https://permanent-assets-download.flockmail.com/signature/7669617/2025-09-25_4a7df2dee01748457af8_28526" width="274" height="274.66493419647134" style="margin-left: -20px; margin-top: -108.226px" />
      </span>
    </div>
  `;

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Generated Signature</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          max-width: 800px;
          margin: 50px auto;
          padding: 20px;
        }
        .signature-output {
          margin-top: 30px;
          padding: 20px;
          border: 1px solid #ddd;
          border-radius: 4px;
          background-color: #f9f9f9;
        }
        .copy-btn {
          background-color: #008CBA;
          color: white;
          padding: 10px 20px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 16px;
          margin-top: 10px;
        }
        .copy-btn:hover {
          background-color: #007399;
        }
        .back-btn {
          background-color: #4CAF50;
          color: white;
          padding: 10px 20px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 16px;
          text-decoration: none;
          display: inline-block;
          margin-bottom: 20px;
        }
        .preview {
          margin-top: 20px;
          padding: 20px;
          border: 1px solid #ccc;
          background-color: white;
        }
        textarea {
          width: 100%;
          height: 200px;
          margin-top: 10px;
          font-family: monospace;
          font-size: 12px;
        }
      </style>
    </head>
    <body>
      <a href="/" class="back-btn">← Back to Form</a>
      <h1>Generated Email Signature</h1>
      
      <h3>Preview:</h3>
      <div class="preview">
        ${signature}
      </div>
      
      <h3>HTML Code (Copy this to your email signature settings):</h3>
      <textarea id="signatureCode" readonly>${signature.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</textarea>
      <br>
      <button class="copy-btn" onclick="copyToClipboard()">Copy HTML Code</button>
      
      <script>
        function copyToClipboard() {
          const textarea = document.getElementById('signatureCode');
          textarea.select();
          document.execCommand('copy');
          alert('HTML code copied to clipboard!');
        }
      </script>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Email signature generator running at http://localhost:${port}`);
});