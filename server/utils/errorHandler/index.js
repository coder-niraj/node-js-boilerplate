import logger from "../logger";

export const errorHandler = (err, req, res, next) => {
    logger.error("❌ Error:" + err.message);
    res.status(400).json({ success: false, message: err.message });
};