import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { findUserByEmail, addUser } from '../simpledatabase.js';

// REGISTER
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    // Validasi
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Nama, email, dan password harus diisi' });
    }
    
    // Cek jika email sudah terdaftar
    const existingUser = findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ error: 'Email sudah terdaftar' });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Buat user baru
    const newUser = addUser({
      name,
      email,
      password: hashedPassword,
      role: role || 'kasir'
    });
    
    res.status(201).json({
      success: true,
      message: 'Registrasi berhasil',
      data: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // DEMO: Auto success untuk credential khusus
    if (email === 'admin@coffee.com' && password === 'admin123') {
      const token = jwt.sign(
        { id: 1, email: 'admin@coffee.com', role: 'admin' },
        process.env.JWT_SECRET || 'ukl_secret_key',
        { expiresIn: '7d' }
      );
      
      return res.json({
        success: true,
        message: 'Login berhasil',
        token,
        user: {
          id: 1,
          name: 'Admin Coffee',
          email: 'admin@coffee.com',
          role: 'admin'
        }
      });
    }
    
    // Cari user
    const user = findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Email atau password salah' });
    }
    
    // Check password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Email atau password salah' });
    }
    
    // Buat token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'ukl_secret_key',
      { expiresIn: '7d' }
    );
    
    res.json({
      success: true,
      message: 'Login berhasil',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};