import { addTransaction, getAllTransactions } from '../simpledatabase.js';

// CREATE ORDER (Customer tanpa login)
export const createOrder = async (req, res) => {
  try {
    const { customerName, orderType, items } = req.body;
    
    // Validasi input
    if (!customerName || !orderType || !items || !Array.isArray(items)) {
      return res.status(400).json({ 
        error: 'customerName, orderType, dan items array harus diisi' 
      });
    }
    
   // Hitung total awal tanpa diskon
  const totalAmount = items.reduce((total, item) => {
  return total + (item.price || 0) * (item.quantity || 0);
}, 0);

  // Hitung diskon 10%
    const discount = totalAmount * 0.10;

    // Total setelah diskon
    const finalTotal = totalAmount - discount;

      
    // Buat transaksi
    const newTransaction = addTransaction({
  customerName,
  orderType,
  items,
  total: finalTotal,
  discount: discount // opsional, biar tahu potongan harga
});

    
    res.status(201).json({
  success: true,
  message: 'Order berhasil dibuat',
  data: {
    orderId: newTransaction.id,
    customerName: newTransaction.customerName,
    orderType: newTransaction.orderType,
    totalAmount: finalTotal,
    discount: discount,
    orderDate: newTransaction.orderDate
  }
});

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL ORDERS (Admin/Kasir only)
export const getAllOrders = async (req, res) => {
  try {
    const transactions = getAllTransactions();
    
    res.json({
      success: true,
      data: transactions
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ORDER BY ID (Admin/Kasir only)
export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const transactions = getAllTransactions();
    const order = transactions.find(t => t.id === parseInt(id));
    
    if (!order) {
      return res.status(404).json({ error: 'Order tidak ditemukan' });
    }
    
    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};