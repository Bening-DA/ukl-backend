import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

// Import routes - PASTIKAN PATH BENAR!
import authRoutes from './routes/authRoutes.js';
import menuRoutes from './routes/menuRoutes.js';
import kasirRoutes from './routes/kasirRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';
import reportRoutes from './routes/reportRoutes.js';

// ES Module dirname fix
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ========== MIDDLEWARE ==========
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ========== STATIC FILES ==========
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log(' Created uploads directory');
}
app.use('/uploads', express.static(uploadsDir));

// ========== ROUTES ==========
// PASTIKAN PREFIX '/api' SESUAI!
app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/kasir', kasirRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/reports', reportRoutes);

// ========== HEALTH CHECK ==========
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'Coffee Ordering System API'
  });
});

// ========== WELCOME ==========
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Coffee Ordering System API',
    endpoints: {
      auth: '/api/auth',
      menu: '/api/menu',
      kasir: '/api/kasir',
      transactions: '/api/transactions',
      reports: '/api/reports',
      health: '/api/health'
    }
  });
});

// ========== 404 HANDLER ==========
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Endpoint tidak ditemukan',
    requestedUrl: req.originalUrl,
    method: req.method,
    availableEndpoints: [
      'GET  /',
      'GET  /api/health',
      'POST /api/auth/register',
      'POST /api/auth/login',
      'GET  /api/menu',
      'POST /api/menu (admin)',
      'GET  /api/kasir (admin)',
      'POST /api/transactions',
      'GET  /api/transactions (admin/kasir)',
      'GET  /api/reports/sales (admin)'
    ]
  });
});

// ========== ERROR HANDLER ==========
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({ 
    error: 'Terjadi kesalahan pada server',
    message: err.message 
  });
});

// ========== START SERVER ==========
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
  console.log('Endpoints:');
  console.log('   GET  http://localhost:' + PORT + '/');
  console.log('   GET  http://localhost:' + PORT + '/api/health');
  console.log('   POST http://localhost:' + PORT + '/api/auth/login');
  console.log('   GET  http://localhost:' + PORT + '/api/menu');
});