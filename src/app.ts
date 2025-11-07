import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello to the World from joe!");
});

app.get("/color", (req, res) => {
  // generate random RGB components
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  // hex string
  const hex = `#${[r, g, b]
    .map((v) => v.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase()}`;

  // rgb string
  const rgb = `rgb(${r}, ${g}, ${b})`;

  // convert to HSL
  const rf = r / 255;
  const gf = g / 255;
  const bf = b / 255;

  const max = Math.max(rf, gf, bf);
  const min = Math.min(rf, gf, bf);
  const delta = max - min;

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (delta !== 0) {
    // Hue
    let hp: number;
    if (max === rf) {
      hp = (gf - bf) / delta;
      if (hp < 0) hp += 6;
    } else if (max === gf) {
      hp = (bf - rf) / delta + 2;
    } else {
      hp = (rf - gf) / delta + 4;
    }
    h = Math.round(hp * 60);

    // Saturation
    s = Math.round((delta / (1 - Math.abs(2 * l - 1))) * 100);
  }

  const lPercent = Math.round(l * 100);
  const hsl = `hsl(${h}, ${s}%, ${lPercent}%)`;

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Random Color</title>
      <style>
        body {
          margin: 0;
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          flex-direction: column;
          gap: 20px;
        }
        .color-box {
          width: 200px;
          height: 200px;
          background-color: ${hex};
          border: 2px solid #333;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: white;
          text-shadow: 1px 1px 2px black;
          font-family: monospace;
        }
        .buttons {
          display: flex;
          gap: 10px;
        }
        button {
          padding: 10px 20px;
          font-size: 16px;
          cursor: pointer;
          border: none;
          border-radius: 5px;
          background-color: #333;
          color: white;
        }
        button:hover {
          background-color: #555;
        }
      </style>
    </head>
    <body>
      <div class="color-box">
        <div id="hex">${hex}</div>
        <div>${rgb}</div>
        <div>${hsl}</div>
      </div>
      <div class="buttons">
        <button onclick="window.location.reload()">Refresh</button>
        <button onclick="copyToClipboard()">Copy Color</button>
      </div>
      <script>
        function copyToClipboard() {
          const hex = document.getElementById('hex').textContent;
          navigator.clipboard.writeText(hex).then(() => {
            alert('Color copied to clipboard!');
          });
        }
      </script>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
