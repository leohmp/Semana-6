import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import 'dotenv/config';
import { authRoutes } from './domains/auth/auth.routes';

const app = express();
const port = process.env.PORT || 3333;

// Middlewares globais
app.use(express.json()); 
app.use(cookieParser()); 


app.use(cors({
    origin: 'http://localhost:8081', // URL onde o Front-End do Vite vai rodar
    credentials: true 
}));


app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'iRepair API rodando perfeitamente! 🚀' });
});

app.use('/auth', authRoutes);


app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});