export const authenticateUser = (req, res, next) => {
    // Middleware to check if user is authenticated
    if (req.isAuthenticated()) {
        return next();
    }
    res.status(401).json({ message: 'Unauthorized' });
};

export const errorHandler = (err, req, res, next) => {
    // Middleware to handle errors
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
};