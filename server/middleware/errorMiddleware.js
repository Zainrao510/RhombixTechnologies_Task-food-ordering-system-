export const errorMiddleware = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Server Error';

  return res.status(status).json({
    success: false,
    status,
    message,
  });
};

export default errorMiddleware;
