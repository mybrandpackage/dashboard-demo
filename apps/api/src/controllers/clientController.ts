import { Request, Response } from 'express';
import { ClientService } from '../services/ClientService.js';

const service = new ClientService();

export const listClients = async (_req: Request, res: Response) => {
  const clients = await service.list();
  return res.json(clients);
};

export const getClient = async (req: Request, res: Response) => {
  const client = await service.getById(req.params.clientId);
  if (!client) return res.status(404).json({ message: 'Client not found' });
  return res.json(client);
};
