const express = require("express");
const { welcome, makeLogin } = require("../controller/api.controller");
const defaultRouter = express.Router();

defaultRouter.get("/", welcome);

defaultRouter.post("/check-login", makeLogin );


module.exports = defaultRouter;
