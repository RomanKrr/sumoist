import express from 'express'
import path from "path";

import { clerkMiddleware } from '@clerk/express'

import { ENV } from './config/env.js';
import { connectDB } from './config/db.js';

const app = express();

const _dirname = path.resolve();

app.use(clerkMiddleware())
app.get("/api/health", (req, res) => {
    res.status(200).json({ messange: "Success" })
})

if (ENV.NODE_ENV == "production") {
    app.use
}

const startServer = async () => {
    await connectDB();
    app.listen(ENV.PORT, () => {
        console.log("Server is running")
    });
    ;
}
startServer();