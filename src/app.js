import express from "express";
import routes from "./routes/index.js";
import errorHandler from "./middlewares/errorHandler.js";
import path from "path";

const app = express();

app.use(express.static("public"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", routes);
app.use(errorHandler);

export default app;
