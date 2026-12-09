const express = require("express");
const defaultRouter = require("./routers/default.router");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/", defaultRouter);

app.listen(3000, () => {
  console.log("server is running on http://localhost:3000");
});
