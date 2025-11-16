import { Router } from 'express';
import { listClients, getClient } from '../controllers/clientController.js';
import { requireAuth, allowRoles } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);
router.get('/', allowRoles(['owner', 'admin']), listClients);
router.get('/:clientId', getClient);

export default router;
