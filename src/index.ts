import cookieParser from "cookie-parser";
import express from "express";
import morgan from "morgan";
import DBConnection from "./config/db";
import config from "./config/config";
import { createServer } from "http";

//routes
import userRoutes from "./routes/user.routes";

const PORT = config.PORT || 3000;
const app = express();
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
import cors from "cors";
import { notFoundHandler } from "./middlewares/notFound";
import globalErrorHandling from "./utils/globalErrorHandling";

app.use("/api/v1/users", userRoutes);

app.use(
  cors({
    origin: [config.FRONTEND_URL],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
    exposedHeaders: [
      "Cross-Origin-Opener-Policy",
      "Cross-Origin-Resource-Policy",
      "Access-Control-Allow-Origin",
    ],
    credentials: true,
  }),
);

DBConnection();

app.use(notFoundHandler);
app.use(globalErrorHandling);

const server = createServer(app);

server.listen(PORT, () => {
  console.log(`Server running on PORT ${PORT}`);
});
