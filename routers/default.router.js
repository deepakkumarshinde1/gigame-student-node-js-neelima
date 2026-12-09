const express = require("express");
const defaultRouter = express.Router();

defaultRouter.get("/", (request, response) => {
  response.json({
    message: "Welcome",
  });
});

defaultRouter.post("/check-login", (request, response) => {
  let data = request.body;
  response.json({
    message: "Login Successfully",
    data,
  });
});

module.exports = defaultRouter;
