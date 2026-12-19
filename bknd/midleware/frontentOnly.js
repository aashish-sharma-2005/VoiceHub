
const frontendOnly = (req, res, next) => {
  const allowedOrigins = [
    "http://localhost:5173",
    "https://voicehub-frontend.vercel.app",
  ];

  const origin = req.headers.origin;

  if (!allowedOrigins.includes(origin)) {
    return res.status(403).json({
      success: false,
      message: "Direct API access is not allowed",
    });
  }

  next();
};

module.exports = frontendOnly;
