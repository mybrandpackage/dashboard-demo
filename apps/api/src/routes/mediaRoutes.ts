import { Router } from 'express';
import { listFiles, createCollection } from '../controllers/mediaController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router({ mergeParams: true });

router.use(requireAuth);
router.get('/', listFiles);
router.post('/collections', createCollection);

export default router;
