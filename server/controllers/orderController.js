const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const Reservation = require('../models/Reservation');

const createOrder = async (req, res) => {
  try {
    const { items, paymentMethod, address, phone, couponCode, paymentId } = req.body;

    if (!items || items.length === 0 || !address || !phone || !paymentMethod) {
      return res.status(400).json({ message: 'Missing required order details.' });
    }

    let totalAmount = 0;
    const orderItems = [];

    // Calculate total price and verify availability
    for (const item of items) {
      const menuItem = await MenuItem.findById(item.menuItemId);
      if (!menuItem) {
        return res.status(404).json({ message: `Menu item with ID ${item.menuItemId} not found.` });
      }
      if (!menuItem.isAvailable) {
        return res.status(400).json({ message: `Menu item "${menuItem.name}" is currently unavailable.` });
      }

      const itemPrice = menuItem.price;
      totalAmount += itemPrice * item.quantity;

      orderItems.push({
        menuItem: menuItem._id.toString(),
        quantity: item.quantity,
        price: itemPrice
      });
    }

    // Process coupon
    let discountAmount = 0;
    if (couponCode && couponCode.toUpperCase() === 'WELCOME10') {
      discountAmount = totalAmount * 0.1; // 10% discount
    }

    const finalAmount = totalAmount - discountAmount;

    // Check payment status
    let paymentStatus = 'Pending';
    if (paymentMethod === 'Razorpay' && paymentId) {
      paymentStatus = 'Paid';
    }

    const newOrder = await Order.create({
      user: req.user.id,
      items: orderItems,
      totalAmount,
      discountAmount,
      finalAmount,
      status: 'New Order',
      paymentMethod,
      paymentStatus,
      paymentId: paymentId || null,
      address,
      phone
    });

    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ message: 'Server error creating order.', error: error.message });
  }
};

const getUserOrders = async (req, res) => {
  try {
    // Read user orders and populate MenuItem objects, sorting newest first
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 }).populate('items.menuItem');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching user orders.', error: error.message });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 }).populate('items.menuItem');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching orders list.', error: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    const updateObj = {};
    if (status) updateObj.status = status;
    if (paymentStatus) updateObj.paymentStatus = paymentStatus;

    const updatedOrder = await Order.findByIdAndUpdate(req.params.id, updateObj, { new: true });
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Server error updating order status.', error: error.message });
  }
};

const getAnalytics = async (req, res) => {
  try {
    const orders = await Order.find({});
    const reservations = await Reservation.find({});
    const menuItems = await MenuItem.find({});

    const totalRevenue = orders
      .filter(o => o.paymentStatus === 'Paid')
      .reduce((sum, o) => sum + o.finalAmount, 0);

    const ordersCount = orders.length;
    const reservationsCount = reservations.length;
    
    // Group sales by category
    const salesByCategory = {};
    menuItems.forEach(item => {
      salesByCategory[item.category] = 0;
    });

    orders.forEach(order => {
      if (order.paymentStatus === 'Paid') {
        order.items.forEach(item => {
          const menuItem = menuItems.find(m => m._id.toString() === (item.menuItem?._id || item.menuItem)?.toString());
          if (menuItem) {
            salesByCategory[menuItem.category] += item.price * item.quantity;
          }
        });
      }
    });

    // Format salesByCategory for frontend chart
    const categoryData = Object.keys(salesByCategory).map(cat => ({
      name: cat,
      value: salesByCategory[cat]
    })).filter(item => item.value > 0);

    // Group sales by status
    const orderStatusCounts = {
      'New Order': 0,
      Accepted: 0,
      Preparing: 0,
      'Ready for Pickup': 0,
      'Out for Delivery': 0,
      Completed: 0,
      Cancelled: 0
    };
    orders.forEach(o => {
      let status = o.status;
      if (status === 'Pending') status = 'New Order';
      if (status === 'Delivered') status = 'Completed';
      
      if (orderStatusCounts[status] !== undefined) {
        orderStatusCounts[status]++;
      }
    });

    res.json({
      totalRevenue,
      ordersCount,
      reservationsCount,
      categoryData,
      statusCounts: Object.keys(orderStatusCounts).map(status => ({
        name: status,
        value: orderStatusCounts[status]
      }))
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error calculating business analytics.', error: error.message });
  }
};

module.exports = {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
  getAnalytics
};
