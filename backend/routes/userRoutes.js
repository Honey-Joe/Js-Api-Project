const express = require('express');
const { getUser, postUser, updateUser, deleteUser } = require('../controllers/userController');
const router = express.Router();


router.get("/get-user", getUser);

router.post("/post-user", postUser);

router.put("/update-user/:id", updateUser);

router.delete("/delete-user/:id" , deleteUser);

module.exports = router;

