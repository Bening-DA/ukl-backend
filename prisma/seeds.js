import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';


async function main() {
  console.log('Seeding database...');
  
  // Hapus data lama (opsional)
  await prisma.orderDetail.deleteMany({});
  await prisma.orderList.deleteMany({});
  await prisma.coffee.deleteMany({});
  await prisma.user.deleteMany({});
  
  // Buat users
  const adminPassword = await bcrypt.hash('admin123', 10);
  const kasirPassword = await bcrypt.hash('kasir123', 10);
  
  const admin = await prisma.user.create({
    data: {
      name: 'Admin Coffee Shop',
      email: 'admin@coffee.com',
      password: adminPassword,
      role: 'admin'
    }
  });
  
  const kasir = await prisma.user.create({
    data: {
      name: 'Kasir Pertama',
      email: 'kasir@coffee.com',
      password: kasirPassword,
      role: 'kasir'
    }
  });
  
  console.log('Users created:');
  console.log('Admin: admin@coffee.com / admin123');
  console.log('Kasir: kasir@coffee.com / kasir123');
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });