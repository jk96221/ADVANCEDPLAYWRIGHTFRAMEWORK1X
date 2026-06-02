import winston from 'winston';
import path from 'path';

const { combine, timestamp, printf, colorize, errors, splat, json } =
  winston.format;

const logDir = path.resolve(process.cwd(), 'logs');

const consoleFormat = printf(
  ({ level, message, timestamp:ts, stack, ...meta }) => {
    const metaStr =
      Object.keys(meta).length > 0
        ? JSON.stringify(meta, null, 2)
        : '';

    return `[${timestamp}] ${level}: ${
      stack || message
    } ${metaStr}`;
  }
);

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',

  format: combine(
    errors({ stack: true }),
    splat(),
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss.SSS' }),
    json()
  ),

  defaultMeta: {
    service: 'playwright-tests',
  },

  transports: [
    new winston.transports.Console({
      format: combine(colorize(), consoleFormat),
    }),

    new winston.transports.File({
      filename: path.join(logDir, 'error.log'),
      level: 'error',
    }),

    new winston.transports.File({
      filename: path.join(logDir, 'combined.log'),
    }),
  ],
});

export default logger;