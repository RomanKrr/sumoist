import express from 'express'
import path from "path";
import { clerkMiddleware } from '@clerk/express'
import { serve } from "inngest/express";
import { functions, inngest } from "./config/inngest.js"

import { ENV } from './config/env.js';
import { connectDB } from './config/db.js';

import userRoutes from "./routes/user.route.js"

const app = express();

const _dirname = path.resolve();


app.use(express.json());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));app.use(clerkMiddleware())   // adds auth object under the req => req.auth(middleware file)

app.use("/api/inngest", serve({ client: inngest, functions}));
app.use("/api/user", userRoutes) 
app.get("/api/health", (req, res) => {
    res.status(200).json({ messange: "Success" })
})

if (ENV.NODE_ENV == "production") {
    app.use
}

const startServer = async () => {
    await connectDB();
    app.listen(ENV.PORT, '0.0.0.0', () => {
        console.log("Server is running")
    });
    ;
}
startServer();