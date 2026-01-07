import { getAllTransactions, getAllMenus } from '../simpledatabase.js';

// GET SALES REPORT
export const getSalesReport = async (req, res) => {
  try {
    const transactions = getAllTransactions();
    const menus = getAllMenus();
    
    // Hitung summary
    let totalOrders = transactions.length;
    let totalRevenue = 0;
    let salesByCoffee = {};
    
    transactions.forEach(transaction => {
      // Hitung total revenue
      transaction.items?.forEach(item => {
        totalRevenue += item.price * item.quantity;
        
        // Group by coffee
        const coffeeName = item.name || `Coffee ${item.coffeeId}`;
        if (!salesByCoffee[coffeeName]) {
          salesByCoffee[coffeeName] = {
            name: coffeeName,
            quantity: 0,
            revenue: 0
          };
        }
        salesByCoffee[coffeeName].quantity += item.quantity;
        salesByCoffee[coffeeName].revenue += item.price * item.quantity;
      });
    });
    
    // Format response
    const report = {
      summary: {
        totalOrders,
        totalRevenue,
        averageOrderValue: totalOrders > 0 ? totalRevenue / totalOrders : 0
      },
      salesByCoffee: Object.values(salesByCoffee),
      recentTransactions: transactions.slice(-5).map(t => ({
        id: t.id,
        customerName: t.customerName,
        orderType: t.orderType,
        total: t.total,
        orderDate: t.orderDate
      }))
    };
    
    res.json({
      success: true,
      data: report
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};