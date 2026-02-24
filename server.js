const app = require('./src/app.js')
const { testEmailConfig } = require('./src/services/emailServices.js');

const PORT = process.env.PORT || 5000;

// Test email configuration on startup
testEmailConfig().then(isReady => {
  if (isReady) {
    console.log('✅ Email service is configured properly');
  } else {
    console.warn('⚠️  Email service is not configured properly');
  }
});

const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    console.log('Process terminated');
  });
});

module.exports = server;