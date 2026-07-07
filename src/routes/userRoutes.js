const express = require("express");
const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getAAAA,
  getBBBB,
  getAAAACCC,
  getPageByLocaleAndSlug,
  getWildcardPage,
} = require("../controllers/userController");

const router = express.Router();
/*
router.get("/", getUsers);
router.get("/:locale/:slug", getPageByLocaleAndSlug);
router.get("/:id", getUserById);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

router.get("/en/aaaa", getAAAA);
router.get("/en/bbbb", getBBBB);
router.get("/en/aaaa/cccc", getAAAACCC);*/

router.get("/:path(*)", getWildcardPage);

module.exports = router;
