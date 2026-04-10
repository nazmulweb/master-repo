const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const config = require('./config');
const logger = require('./utils/logger');
const errorHandler = require('./middleware/errorHandler');
const apiResponse = require('./utils/apiResponse');

const app = express();

// Security HTTP headers
app.use(helmet());

// Parse json request body
app.use(express.json());

// Parse urlencoded request body
app.use(express.urlencoded({ extended: true }));

// Enable cors
app.use(cors({ origin: config.frontendUrl, credentials: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 100, // limit each IP to 100 requests per windowMs
  message: apiResponse(429, 'Too many requests, please try again later.'),
});
app.use('/api', limiter);

// Request logger
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.url}`);
  next();
});

// Health check endpoints
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// v1 api routes (to be created)
// app.use('/api/v1', require('./routes/v1'));

// send back a 404 error for any unknown api request
app.use((req, res, next) => {
  const ApiError = require('./utils/apiError');
  next(new ApiError(404, 'API Not found'));
});

// Error handling middleware
app.use(errorHandler);

// Database connection & Server start
const prisma = require('./config/database');

const startServer = async () => {
  try {
    await prisma.$connect();
    logger.info('Connected to PostgreSQL Database via Prisma');
    
    const server = app.listen(config.port, () => {
      logger.info(`Server listening on port ${config.port}`);
    });

    // Handle unhandled promise rejections
    process.on('unhandledRejection', (err) => {
      logger.error('UNHANDLED REJECTION! 💥 Shutting down...');
      logger.error(err.name, err.message);
      server.close(() => {
        process.exit(1);
      });
    });

    process.on('SIGTERM', () => {
      logger.info('👋 SIGTERM RECEIVED. Shutting down gracefully');
      server.close(() => {
        logger.info('💥 Process terminated!');
      });
    });

  } catch (err) {
    logger.error('Unable to connect to the database:', err);
    process.exit(1);
  }
};

startServer();

module.exports = app;
