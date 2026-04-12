import express from 'express'
import path from "path";
import { clerkMiddleware } from '@clerk/express'
import { serve } from "inngest/express";
// import { functions, inngest } from "./config/inngest.js"
import clerkWebhook from "./routes/clerk.webhook.js";

import { ENV } from './config/env.js';
import { connectDB } from './config/db.js';

import userRoutes from "./routes/user.route.js"

const app = express();
app.use((req, res, next) => {
  console.log("REQ:", req.method, req.url);
  next();
});
const _dirname = path.resolve();


app.use(express.json());

app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));

// app.use("/api/inngest", serve({ client: inngest, functions}));

app.use("/api/clerk/webhook", clerkWebhook);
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