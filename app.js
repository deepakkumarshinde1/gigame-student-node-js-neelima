const express = require("express");
const mongoose = require("mongoose");
const defaultRouter = require("./routers/default.router");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/api", defaultRouter);
const dbUrl = "mongodb://127.0.0.1:27017/my-app";
mongoose.connect(dbUrl)
  .then(() =>{
        console.log("server connected")
        app.listen(3000, () => {
          console.log("server is running on http://localhost:3000");
        });
    })
    .catch((error) =>{
      console.log(error);
      process.exit(1);
    });
