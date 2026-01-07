import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function createAdminUser() {
  try {
    console.log('Creating admin user...');
    
    // Hash password
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    // Buat admin user
    const admin = await prisma.user.create({
      data: {
        name: 'Admin Utama',
        email: 'admin@coffee.com',
        password: hashedPassword,
        role: 'admin'
      }
    });
    
    console.log('Admin created successfully!');
    console.log('Login credentials:');
    console.log('Email: admin@coffee.com');
    console.log('Password: admin123');
    
    // Buat kasir juga
    const kasirPassword = await bcrypt.hash('kasir123', 10);
    await prisma.user.create({
      data: {
        name: 'Kasir Pertama',
        email: 'kasir@coffee.com',
        password: kasirPassword,
        role: 'kasir'
      }
    });
    
    console.log('Kasir created: kasir@coffee.com / kasir123');
    
  } catch (error) {
    if (error.code === 'P2002') {
      console.log('User already exists, skipping...');
    } else {
      console.error('Error:', error.message);
    }
  } finally {
    await prisma.$disconnect();
  }
}

// Jalankan
createAdminUser();