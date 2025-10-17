import express from "express"
import winston from "winston"
import dotenv from "dotenv"
import path from 'path'
import cors from "cors"
import { errorHandler } from "./utils/errorHandler"
import helmet from "helmet"
import xss from "xss-clean"
import limiter from "./utils/rateLimiter"
import config from "./config"
let app = express()




//tools and plugins
app.use(limiter);
app.use(express.json())
app.use(cors({ origin: config.CLIENT, credentials: true }))
app.use(express.static(path.join(__dirname, "../public")))
app.use(express.static(path.join(__dirname, "../packages")))
app.use(express.urlencoded({ extended: false }))
app.use(helmet())
app.use(xss());

//routes
// app.use(router)

//error handlers
app.use(errorHandler)

export default app
