import express from "express";
import cors from "cors";
import morgan from "morgan";
import productRoute from "./routes/product.route.js" 


const app = express();

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim());

app.use(
    cors({
        origin(origin, callback) {
            if (
                !origin ||
                allowedOrigins.includes(origin) ||
                /^http:\/\/localhost:\d+$/.test(origin)
            ) {
                callback(null, true);
            } else {
                callback(new Error("Not allowed by CORS"));
            }
        },
        credentials: true,
    })
);
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/products",productRoute);

app.get("/", (req,res)=>{
    res.send("API Running")
});

export default app;
