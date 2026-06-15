export const validateEmail = (email) => {
  const regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  return regex.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 8;
};

export const validatePhone = (phone) => {
  const regex = /^[0-9]{10}$/;
  return regex.test(phone.replace(/\D/g, ''));
};

export const formatCurrency = (amount) => {
  return `₹${amount.toFixed(2)}`;
};

export const getStatusColor = (status) => {
  const colors = {
    Pending: 'warning',
    Preparing: 'info',
    'Out for Delivery': 'primary',
    Delivered: 'success',
    Cancelled: 'danger',
  };
  return colors[status] || 'secondary';
};

export const getStatusBadge = (status) => {
  return `<span class="badge bg-${getStatusColor(status)}">${status}</span>`;
};
