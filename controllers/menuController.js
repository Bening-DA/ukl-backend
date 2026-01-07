import { getAllMenus, addMenu } from '../simpledatabase.js';
import { uploadMenuImage } from '../utils/upload.js';

// ========== GET ALL COFFEE ==========
export const getAllCoffee = async (req, res) => {
  try {
    const menus = getAllMenus();
    
    res.json({
      success: true,
      count: menus.length,
      data: menus
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ========== GET COFFEE BY ID ==========
export const getCoffeeById = async (req, res) => {
  try {
    const { id } = req.params;
    const menus = getAllMenus();
    const coffee = menus.find(menu => menu.id === parseInt(id));
    
    if (!coffee) {
      return res.status(404).json({ error: 'Menu tidak ditemukan' });
    }
    
    res.json({
      success: true,
      data: coffee
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ========== CREATE COFFEE ==========
export const createCoffee = (req, res) => {
  uploadMenuImage(req, res, async (err) => {
    try {
      if (err) {
        return res.status(400).json({ error: err.message });
      }

      const { name, size, price } = req.body;
      
      // Validasi input
      if (!name || !size || !price) {
        return res.status(400).json({ error: 'Nama, size, dan harga harus diisi' });
      }

      // Buat menu baru
      const newMenu = addMenu({
        name,
        size,
        price: parseInt(price),
        image: req.file ? req.file.filename : 'default.jpg'
      });

      res.status(201).json({
        success: true,
        message: 'Menu berhasil ditambahkan',
        data: newMenu
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
};

// ========== UPDATE COFFEE ==========
export const updateCoffee = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, size, price } = req.body;
    
    const menus = getAllMenus();
    const coffeeIndex = menus.findIndex(menu => menu.id === parseInt(id));
    
    if (coffeeIndex === -1) {
      return res.status(404).json({ error: 'Menu tidak ditemukan' });
    }
    
    // Update data
    const updatedCoffee = {
      ...menus[coffeeIndex],
      name: name || menus[coffeeIndex].name,
      size: size || menus[coffeeIndex].size,
      price: price ? parseInt(price) : menus[coffeeIndex].price,
      updatedAt: new Date().toISOString()
    };
    
    menus[coffeeIndex] = updatedCoffee;
    
    res.json({
      success: true,
      message: 'Menu berhasil diperbarui',
      data: updatedCoffee
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ========== DELETE COFFEE ==========
export const deleteCoffee = async (req, res) => {
  try {
    const { id } = req.params;
    let menus = getAllMenus();
    
    const coffeeIndex = menus.findIndex(menu => menu.id === parseInt(id));
    
    if (coffeeIndex === -1) {
      return res.status(404).json({ error: 'Menu tidak ditemukan' });
    }
    
    // Hapus dari array
    const deletedCoffee = menus.splice(coffeeIndex, 1)[0];
    
    res.json({
      success: true,
      message: 'Menu berhasil dihapus',
      data: deletedCoffee
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ========== UPLOAD IMAGE ONLY ==========
export const uploadCoffeeImage = (req, res) => {
  uploadMenuImage(req, res, async (err) => {
    try {
      if (err) {
        return res.status(400).json({ error: err.message });
      }

      if (!req.file) {
        return res.status(400).json({ error: 'Tidak ada file yang diupload' });
      }

      res.json({
        success: true,
        message: 'Gambar berhasil diupload',
        data: {
          filename: req.file.filename,
          url: `/uploads/${req.file.filename}`
        }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
};