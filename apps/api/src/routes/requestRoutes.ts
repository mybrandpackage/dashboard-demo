import { Router } from 'express';
import { createRequest, listRequests, updateRequest } from '../controllers/requestController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router({ mergeParams: true });

router.use(requireAuth);
router.get('/', listRequests);
router.post('/', createRequest);
router.patch('/:requestId', updateRequest);

export default router;
