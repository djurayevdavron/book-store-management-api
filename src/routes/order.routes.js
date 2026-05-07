import express from "express";
import * as controller from "../controllers/order.controller.js";
import validate from "../middlewares/validate.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import { createOrderSchema } from "../validators/order.validator.js";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  validate(createOrderSchema),
  controller.createOrder
);

router.get(
  "/",
  authMiddleware,
  controller.getAllOrders
);

router.get(
  "/my/:userId",
  authMiddleware,
  controller.getUserOrders
);

router.patch(
  "/:id/cancel",
  authMiddleware,
  controller.cancelOrder
);
export default router;