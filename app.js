const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("My EC2 App Working!");
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Server started");
});
