
const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

// Import controller functions
const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
} = require("../controllers/taskController");

// Protect all task routes
router.use(protect);

// CREATE TASK
router.post("/", createTask);

// GET ALL TASKS
router.get("/", getAllTasks);

// GET SINGLE TASK
router.get("/:id", getTaskById);

// UPDATE TASK
router.put("/:id", updateTask);

// DELETE TASK
router.delete("/:id", deleteTask);

// EXPORT ROUTER
module.exports = router;
