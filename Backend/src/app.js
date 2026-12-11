import express from "express";
import authRouter from "./routes/auth.routes.js";
import leadRouter from "./routes/lead.routes.js";
import path from "path";
import { fileURLToPath } from 'url';
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
app.use(express.static('./public'));


app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.use("/api/auth", authRouter);
app.use("/api/lead", leadRouter)


app.use('*name', (req,res) => {
    // res.send("this api is not exists in this App")
    res.sendFile(path.join(__dirname,"..","/public/index.html"))
})

export default app


