import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { env } from '@config/env.js';
import { AppDataSource } from '@config/data-source.js';
import authRoutes from '@routes/authRoutes.js';
import clientRoutes from '@routes/clientRoutes.js';
import requestRoutes from '@routes/requestRoutes.js';
import mediaRoutes from '@routes/mediaRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());

const storageDir = path.resolve(env.storageDir);
if (!fs.existsSync(storageDir)) {
  fs.mkdirSync(storageDir, { recursive: true });
}
app.use('/storage', express.static(storageDir));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/auth', authRoutes);
app.use('/clients', clientRoutes);
app.use('/clients/:clientId/requests', requestRoutes);
app.use('/clients/:clientId/media', mediaRoutes);

AppDataSource.initialize()
  .then(() => {
    app.listen(env.port, () => {
      console.log(`API running on port ${env.port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start data source', error);
    process.exit(1);
  });
