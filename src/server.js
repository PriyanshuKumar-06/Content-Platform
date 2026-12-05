import dotenv from "dotenv";
dotenv.config();
import { app } from "./app.js";
import connectDB from "./db/DBconnect.js";
const port = process.env.PORT;

app.get("/", (req,res) => {
    res.send("Hello World")
})

connectDB().then(() => {
    app.listen(port, () => {
        console.log(`Server is listening at port : http://localhost:${port}`);
    })
}).catch((error) => {
    console.log("MONGODB CONNECTION FAILED: ", error);
})


