

let menus = [
  {
    id: 1,
    name: "Espresso",
    size: "Medium",
    price: 25000,
    image: "espresso.jpg",
    createdAt: "2024-01-15T10:30:00.000Z"
  },
  {
    id: 2,
    name: "Cappuccino",
    size: "Large",
    price: 30000,
    image: "cappuccino.jpg",
    createdAt: "2024-01-15T11:00:00.000Z"
  }
];

let users = [
  {
    id: 1,
    name: "Admin Coffee",
    email: "admin@coffee.com",
    password: "$2a$10$N9qo8uLOickgx2ZMRZoMye.jG6W7Z1bWk7.6CJQ.7JzQ7JzQ7JzQ7J", // admin123
    role: "admin"
  }
];

let transactions = [];

// Fungsi untuk mendapatkan semua menu
export const getAllMenus = () => [...menus];

// Fungsi untuk menambah menu
export const addMenu = (menuData) => {
  const newMenu = {
    id: menus.length + 1,
    ...menuData,
    createdAt: new Date().toISOString()
  };
  menus.push(newMenu);
  return newMenu;
};

// Fungsi untuk update menu
export const updateMenu = (id, menuData) => {
  const index = menus.findIndex(menu => menu.id === parseInt(id));
  if (index !== -1) {
    menus[index] = { ...menus[index], ...menuData, updatedAt: new Date().toISOString() };
    return menus[index];
  }
  return null;
};

// Fungsi untuk delete menu
export const deleteMenu = (id) => {
  const index = menus.findIndex(menu => menu.id === parseInt(id));
  if (index !== -1) {
    return menus.splice(index, 1)[0];
  }
  return null;
};

// Fungsi untuk mencari user by email
export const findUserByEmail = (email) => {
  return users.find(user => user.email === email);
};

// Fungsi untuk menambah user
export const addUser = (userData) => {
  const newUser = {
    id: users.length + 1,
    ...userData,
    createdAt: new Date().toISOString()
  };
  users.push(newUser);
  return newUser;
};


// Fungsi untuk menambah transaksi
export const addTransaction = (transactionData) => {
  const newTransaction = {
    id: transactions.length + 1,
    ...transactionData,
    orderDate: new Date().toISOString(),
    createdAt: new Date().toISOString()
  };
  transactions.push(newTransaction);
  return newTransaction;
};

// Fungsi untuk mendapatkan semua transaksi
export const getAllTransactions = () => [...transactions];

