const errorMiddleware = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    if (err.isOperational) {
        res.status(err.statusCode).json({
            status: err.status,
            message: err.message,
            stack: err.stack
        });
    } else {
        res.status(200).json({
            status: 'error',
            message: 'Something went very wrong!',
            originalError: err 
        });
    }
};

module.exports = errorMiddleware;
