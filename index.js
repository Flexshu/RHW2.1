import express from "express";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.static(path.join(__dirname, "public")));

app.get("/calculate", (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);
  const op = req.query.op;

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).json({ error: "Некоректні числа" });
  }

  let result;

  switch (op) {
    case "+":   result = a + b; break;
    case "−":   result = a - b; break;
    case "*":   result = a * b; break;
    case "/":
      if (b === 0) return res.status(400).json({ error: "Ділення на нуль" });
      result = a / b;
      break;
    case "mod":
      if (b === 0) return res.status(400).json({ error: "Ділення на нуль" });
      result = a % b;
      break;
    default:
      return res.status(400).json({ error: "Невідомий оператор" });
  }

  res.json({ result: parseFloat(result.toFixed(10)) });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(3000, () => {
  console.log("Engine started on port 3000.");
});