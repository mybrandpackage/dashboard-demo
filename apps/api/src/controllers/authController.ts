import { Request, Response } from 'express';
import { AuthService } from '../services/AuthService.js';
import { verifyRefreshToken, signAccessToken } from '@utils/token.js';

const service = new AuthService();

export const registerDIY = async (req: Request, res: Response) => {
  try {
    const { email, password, displayName } = req.body;
    const user = await service.registerDIYOwner(email, password, displayName);
    return res.status(201).json(user);
  } catch (error) {
    return res.status(400).json({ message: (error as Error).message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const result = await service.login(email, password);
    return res.json(result);
  } catch (error) {
    return res.status(401).json({ message: (error as Error).message });
  }
};

export const refresh = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;
    const payload = verifyRefreshToken(refreshToken);
    const accessToken = signAccessToken(payload);
    return res.json({ accessToken });
  } catch (error) {
    return res.status(401).json({ message: 'Invalid refresh token' });
  }
};
