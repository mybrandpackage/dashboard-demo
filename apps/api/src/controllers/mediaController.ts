import { Request, Response } from 'express';
import { MediaService } from '../services/MediaService.js';

const service = new MediaService();

export const listFiles = async (req: Request, res: Response) => {
  const files = await service.listFiles(req.params.clientId);
  return res.json(files);
};

export const createCollection = async (req: Request, res: Response) => {
  const collection = await service.createCollection(req.params.clientId, req.body.name);
  return res.status(201).json(collection);
};
