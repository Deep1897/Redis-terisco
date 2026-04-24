// const express = require('express');
// const todoRoutes = express.Router();
// const Controller = require('../controller/todoController');

// // POST: Save todo
// todoRoutes.post('/save', Controller.createUser);
// todoRoutes.post('/update/:id',Controller.userUpdate)
// todoRoutes.delete('/delete/:id',Controller.deleteUser)
// todoRoutes.get('/all',Controller.getAllUser)


// module.exports = todoRoutes;

const express = require("express");
const router = express.Router();
const Controller = require('../controller/todoController');
const cache = require("../util/cacheMiddleware");

router.post("/save", Controller.createUser);
router.get("/all", cache, Controller.getAllUser); // 🔥 cache added
router.post("/update/:id", Controller.userUpdate);
router.delete("/delete/:id", Controller.deleteUser);

module.exports = router;