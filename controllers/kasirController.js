import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Get Semua Kasir
export const getAllKasir = async (req, res) => {
  try {
    const kasir = await prisma.user.findMany({
      where: { role: 'kasir' },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true
      }
    });

    res.json({
      success: true,
      data: kasir
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create Kasir
export const createKasir = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Semua field wajib diisi!" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const kasir = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: role || 'kasir'
      }
    });

    res.status(201).json({
      success: true,
      message: "Kasir berhasil dibuat",
      data: kasir
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Kasir
export const updateKasir = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password } = req.body;

    const updateData = { name, email };

    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const kasir = await prisma.user.update({
      where: { id: parseInt(id) },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true
      }
    });

    res.json({
      success: true,
      message: 'Kasir berhasil diperbarui',
      data: kasir
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Hapus Kasir
export const deleteKasir = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.user.delete({
      where: { id: parseInt(id) }
    });

    res.json({
      success: true,
      message: 'Kasir berhasil dihapus'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
