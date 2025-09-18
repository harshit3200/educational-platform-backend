import express from 'express';
import 'dotenv/config';
import db from './utils/database/db.js';
import userRoutes from './utils/services/router/userRouter.js';
import  urlencoded  from 'body-parser';
const PORT = process.env.PORT || 3002;
import cors from 'cors';
const app = express();
app.use(express.urlencoded({extended:true}))


app.use(cors({
    origin: 'http://localhost:3000', 
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true
}));

app.use(express.json());
app.get("/", (req, res) => {
    res.json("Welcome to backend code");
    console.log("This is our JSON Web Token server");
});


app.use("/api/users", userRoutes);

app.listen(PORT, () => {
    console.log(`✅ Server is running on http://localhost:${PORT}`);
    db()
});
