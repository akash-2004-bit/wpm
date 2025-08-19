export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
};

export const generateToken = (user) => {
    const jwt = require('jsonwebtoken');
    const secretKey = process.env.JWT_SECRET || 'your_secret_key';
    const token = jwt.sign({ id: user.id }, secretKey, { expiresIn: '1h' });
    return token;
};