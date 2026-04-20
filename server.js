const express = require("express");
const app = express();

app.get("/insert", (req, res) => {
  const temp = req.query.temp;

  console.log("Received temp:", temp);

  res.send("OK: " + temp);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});