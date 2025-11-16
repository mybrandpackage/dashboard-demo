import { Request, Response } from 'express';
import { RequestService } from '../services/RequestService.js';

const service = new RequestService();

export const listRequests = async (req: Request, res: Response) => {
  const { clientId } = req.params;
  const requests = await service.listByClient(clientId);
  return res.json(requests);
};

export const createRequest = async (req: Request, res: Response) => {
  const { clientId } = req.params;
  const payload = await service.create({ ...req.body, client: { id: clientId } as any });
  return res.status(201).json(payload);
};

export const updateRequest = async (req: Request, res: Response) => {
  const entity = await service.update(req.params.requestId, req.body);
  return res.json(entity);
};
