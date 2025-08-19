import express from 'express';
import ProductController from '../controllers/index.js';
import UserController from '../controllers/index.js';

const router = express.Router();

const productController = new ProductController();
const userController = new UserController();

const setRoutes = (app) => {
    router.get('/products', productController.getAllProducts.bind(productController));
    router.get('/products/:id', productController.getProductById.bind(productController));
    router.post('/register', userController.registerUser.bind(userController));
    router.post('/login', userController.loginUser.bind(userController));

    app.use('/api', router);
};

export default setRoutes;