import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import chartRoutes from "./routes/chartRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // parse JSON

// routes
app.use("/api/charts", chartRoutes);
app.use("/user", userRoutes);

// health
app.get("/", (req, res) => res.send("API is running"));

// app.post("/login", (req, res)=>{
//     const {username, password} = req.body;
//     console.log(username, password);
//     // res.send(`${username}, ${password} Welcome back`);
//     res.redirect("http://localhost:3000/", {username, password});
// });

// app.post("/login", (req, res) => {
//   const { username, password } = req.body;
//   console.log(username, password);

//   if (username === "admin" && password === "1234") {
//     return res.json({ success: true, message: "Login successful" });
//   } else {
//     return res.json({ success: false, message: "Invalid credentials" });
//   }
// });

// app.post("/signup", (req, res) => {
//   const { username, email, password } = req.body;
//   console.log(username, email, password);
//   res.json({ success: true, message: "SignUp Successfull" });
//   if (email !== "" || email !== null) {
//     res.json({ success: true, message: "SignUp Successfull" });
//   } else {
//     res.json({ success: false, message: "Invalid Email" });
//   }
// });



// middlewares
app.use(notFound);
app.use(errorHandler);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
