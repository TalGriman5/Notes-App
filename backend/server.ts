import app from './expressApp';
import { connectDB } from './config/db';

const PORT = 3001;

const startServer = async () => {
  // must connect to db before listening to requests
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
};

startServer();