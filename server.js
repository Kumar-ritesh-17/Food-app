import express from "express"
import connectDB from "./config/db.js";
import router from "./routes/foodRoute.js";

const app = express();
const PORT = 4000;


app.get("/",(req,res)=>{
    res.send("API Working");
})

app.use(express.json());
app.use("/api/food",router)
app.use("/images",express.static("uploads"))
try {
    await connectDB();
    app.listen(PORT,()=>{
        console.log(`Server started at http://localhost:${PORT}`)
    })
} catch (error) {
    process.exit(0)
}


