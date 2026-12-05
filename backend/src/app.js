import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import cookieParser from "cookie-parser";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename)

app.use(cors({
    origin : process.env.CORS_ORIGIN,
    credentials : true
})) 

app.use(express.static(path.join(__dirname, "../public")))

app.use(express.json({limit: "16kb"}))

app.use(express.urlencoded({extended: true, limit : "16kb"}))

app.use(cookieParser())

export {app}