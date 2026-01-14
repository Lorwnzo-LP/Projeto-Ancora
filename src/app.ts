import "express-async-errors";
import express, { Application } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import router from "./routes/index";
import errorMiddleware from "./middlewares/error.middleware";
export const app: Application = express();


//Middlewares globais
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use((req, res, next) => {
  console.log("entrou:", req.method, req.url);
  next();
})

app.get("/ping", (req, res) => {
  return res.status(200).json({ pong: true });
})

//Rotas
app.use("/api", router);

app.use((req, res, next) => {
  console.log("saiu das rotas: ", req.method, req.url);

  next();
})

//Middleware global de erro (sempre por último)
app.use(errorMiddleware);