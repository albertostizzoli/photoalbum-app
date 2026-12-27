import express from 'express';
import cookieParser from 'cookie-parser';

// Import rotte
import photoRouter from "./routers/photoRouter";
import categoryRouter from "./routers/categoryRouter";

const app = express();

// lavora sulle richieste, non sulle risposte. 
// Legge il JSON che arriva dal frontend e lo mette in req.body. Le risposte le converte res.json().
app.use(express.json()); 

// legge i cookie inviati dal browser e li mette in req.cookies
app.use(cookieParser());

// Rotte 
app.use("/api/photos", photoRouter);
app.use("/api/categories", categoryRouter);


app.listen(3000, () => console.log("http://localhost:3000"));

