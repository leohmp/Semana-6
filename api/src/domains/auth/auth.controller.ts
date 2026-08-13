import { Request, Response } from 'express';
import { AuthService } from './auth.service';

const authService = new AuthService();

export class AuthController {
  async register(req: Request, res: Response): Promise<void> {
    try {
      const { name, email, password } = req.body;
      if (!name || !email || !password) {
         res.status(400).json({ error: 'Nome, e-mail e senha são obrigatórios.' });
         return;
      }

      const user = await authService.register(name, email, password);
       res.status(201).json({
        message: 'Usuário criado com sucesso!',
        user: { id: user.id, name: user.name, email: user.email }
      });
    } catch (error: any) {
       res.status(400).json({ error: error.message });
    }
  }

  async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        res.status(400).json({ error: 'E-mail e senha são obrigatórios.' });
        return;
      }

      const { user, token } = await authService.login(email, password);

      // injetando o JWT em um Cookie 
      res.cookie('token', token, {
        httpOnly: true, 
        secure: process.env.NODE_ENV === 'production', 
        sameSite: 'lax', 
        maxAge: 24 * 60 * 60 * 1000 
      });

      res.status(200).json({
        message: 'Login realizado com sucesso!',
        user: { id: user.id, name: user.name, email: user.email }
      });
    } catch (error: any) {
      res.status(401).json({ error: error.message });
    }
  }

  async logout(req: Request, res: Response): Promise<void> {
    // Apenas limpa o cookie que contém o token
    res.clearCookie('token');
    res.status(200).json({ message: 'Logout realizado com sucesso!' });
  }

  async me(req: any, res: Response): Promise<void> {
    try {
      // O req.userId foi injetado aqui pelo nosso authMiddleware!
      const userId = req.userId; 
      const user = await authService.getMe(userId);
      
      res.status(200).json({ 
        user: { id: user.id, name: user.name, email: user.email } 
      });
    } catch (error: any) {
      res.status(401).json({ error: error.message });
    }
  }
}