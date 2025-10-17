import Joi from 'joi';
import dotenv from "dotenv"
dotenv.config()
let envSchema = Joi.object({
    NODE_ENV: Joi.string().valid('development', 'production', 'test').required(),
    PORT: Joi.number().default(3001),
    CLIENT: Joi.string().uri().required(),
    DB: Joi.string().uri().required(),
})
const { error, value: env } = envSchema.validate(process.env, { allowUnknown: true });
if (error) throw new Error(`⚠️ Config validation error: ${error.message}`);
export default env