import 'dotenv/config';
import app from './app.js';
import { connectDatabase } from './config/db.js';

const port = process.env.PORT || 5000;

async function startServer() {
  await connectDatabase();
  app.listen(port, () => {
    console.log(`Vahanex backend running on http://localhost:${port}`);
  });
}

startServer().catch(error => {
  console.error('Backend failed to start:', error.message);
  process.exit(1);
});
