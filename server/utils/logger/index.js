import winston, { level } from "winston";

let logger = winston.createLogger({
    level: "info",
    format: winston.format.combine(
        winston.format.colorize(),
        winston.format.timestamp({ format: "HH:MM:YYYY hh:hh:ss" }),
        winston.format.printf((info) => {
            return `${info.timestamp} logger : ${info.level} message: ${info.message}`
        })
    ),
    transports: [
        new winston.transports.Console(),
        new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
        new winston.transports.File({ filename: 'logs/combined.log' })
    ]

})

export default logger