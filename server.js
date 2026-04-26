const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/insert", (req, res) => {
  const temp = req.query.temp;

  console.log("Received temp:", temp);

  res.send("OK: " + temp);
});

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});