require('./config/env');
const app = require('./server');
const connectDB = require('./config/db');

const { PORT } = require('./config/env');

const startServer = async () => {
  try {
    await connectDB(); // wait for DB
    app.listen(PORT, () => console.log(`🚀 Server running on port http://localhost:${PORT}`));
  } catch (err) {
    console.error('❌ Failed to start server:', err.message);
    process.exit(1);
  }
};

startServer();
