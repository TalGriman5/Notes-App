import app from './expressApp';
import { connectDB } from './config/db';
import { PORT } from './consts'; 

const startServer = async () => {
  // must connect to db before listening to requests
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is running on http://127.0.0.1:${PORT}`);
  });
};

startServer();