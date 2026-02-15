const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./docs/swagger');
const userRoutes = require('./routes/user.routes');
const orderRoutes = require('./routes/order.routes');
const { AppError, errorMiddleware } = require('./middlewares/error.middleware');

const app = express();

app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/users', userRoutes);
app.use('/orders', orderRoutes);

app.use((req, res, next) => {
  next(new AppError('Route not found', 404));
});

app.use(errorMiddleware);

module.exports = app;
