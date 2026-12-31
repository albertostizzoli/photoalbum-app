import express from 'express';
import cookieParser from 'cookie-parser';

// Rotte
import authRouter from "./routers/authRouter";
import categoryRouter from "./routers/categoryRouter";
import photoRouter from "./routers/photoRouter";
import messageRouter from "./routers/messageRouter";
import adminRouter from "./routers/adminRouter";

// Middleware
import { errorHandler } from './middlewares/errorHandler';

// lavora sulle richieste, non sulle risposte. 
// Legge il JSON che arriva dal frontend e lo mette in req.body. Le risposte le converte res.json().
const app = express();
app.use(express.json()); 

// legge i cookie inviati dal browser e li mette in req.cookies
app.use(cookieParser());

// questa cartella è pubblica così il browser può mostrare le immagini
app.use("/uploads", express.static("uploads"));

// Rotte 
app.use("/api/auth", authRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/photos", photoRouter);
app.use("/api/messages", messageRouter);
app.use("/api/admin", adminRouter);

// Errori
app.use(errorHandler);


app.listen(3000, () => console.log("http://localhost:3000"));

