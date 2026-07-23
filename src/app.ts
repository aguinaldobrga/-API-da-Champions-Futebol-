import express from "express";
import router from "./router/router.ts";
import cors from "cors";


export function createApp() {
  const app = express();

  app.use(express.json());
  app.use("/api", router);

  const corsOptions = {
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  };
  app.use(cors(corsOptions));

  return app;
}




