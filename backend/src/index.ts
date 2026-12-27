import express from 'express';
import cookieParser from 'cookie-parser';

// Import rotte
import photoRouter from "./routers/photoRouter"

const app = express();
app.use(express.json());
app.use(cookieParser());

// Rotte 
app.use("/api/photos", photoRouter);


app.listen(3000, () => console.log("http://localhost:3000"));

