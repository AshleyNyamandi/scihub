import app from './app.js';
import { connectDB } from './config/db.js';
import { NODE_ENV, PORT } from './config/env.js';


const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running in ${NODE_ENV} mode on port ${PORT}`);
  });
};

startServer();