import {Router} from "express";
import { UserController } from "../controllers/UserController";
import { ProductController } from "../controllers/ProductController";
import { CuponController } from "../controllers/CuponController";

const router = Router();

// user routes
router.post("/user", UserController.createUser);
router.get("/user/:userId", UserController.readUser);
router.get("/users", UserController.readAllUsers);
router.put("/user/:userId", UserController.updateUser);
router.delete("/user/:userId", UserController.deleteUser);

//product routes
router.post("/product", ProductController.createProduct);
router.get("/product/:productId", ProductController.readProduct);
router.get("/products", ProductController.readAllProducts);
router.put("/product/:productId", ProductController.updateProduct);
router.delete("/product/:productId", ProductController.deleteProduct);

//cupon routes
router.post("/cupon", CuponController.createCupon);
router.get("/cupon/:cuponId", CuponController.readCupon);
router.get("/cupons", CuponController.readAllCupons);
router.put("/cupon/:cuponId", CuponController.updateCupon);
router.delete("/cupon/:cuponId", CuponController.deleteCupon);

export default router;

