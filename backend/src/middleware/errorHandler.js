const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Malformed JSON" });
  }

  const status = err.status ?? 500;

  if (status >= 500) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }

  res.status(status).json({ message: err.message });
};

export default errorHandler;
