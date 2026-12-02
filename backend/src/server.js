import dotenv from "dotenv";
dotenv.config();
import { app } from "./app.js";

const port = process.env.PORT;

app.get("/", (req,res) => {
    res.send("")
})

app.listen(port, () => {
    console.log(`Server is listening at port : http://localhost:${port}`);
})

