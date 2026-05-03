import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware";
import UserValidations from "../validations/uservalidation";

import {
  getState,
  getCountry,
  getDistrict,
  addMenuHierarchy,
  getMenuHierarchy,
  createConfigGroup,
  createConfigParam,
} from "../controllers/configController";

import {
  signIn,
  signUp,
  getUsers,
  deleteUser,
  updateUser,
  getSpecificUserData,
} from "../controllers/userController";

import {
  getRoles,
  addEditRole,
  getSpecificRole,
} from "../controllers/roleController";


const router = Router();


//User management routes
router.post("/signUp", signUp);
router.put("/users/:id", authMiddleware, updateUser);
router.post("/GetUserList", authMiddleware, getUsers);
router.delete("/users/:id", authMiddleware, deleteUser);
router.post("/signIn", UserValidations.signInValidation, signIn);
router.post("/GetSpecificUser", authMiddleware, getSpecificUserData);


//Configuration routes
router.post("/getState", getState);
router.post("/getCountry", getCountry);
router.post("/getDistrict", getDistrict);
router.post("/createConfigGroup", createConfigGroup);
router.post("/createConfigParam", createConfigParam);
router.post("/getMenuHierarchy", authMiddleware, getMenuHierarchy);
router.post("/addMenuHierarchy", authMiddleware, addMenuHierarchy);


//Role management routes
router.post("/getRoleList", authMiddleware, getRoles);
router.post("/addEditRole", authMiddleware, addEditRole);
router.post("/getSpecificRole", authMiddleware, getSpecificRole);

export default router;
