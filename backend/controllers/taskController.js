
const Task = require("../models/Task");

// 1. CREATE A NEW TASK
const createTask = async (req, res) => {
    try {
        const { title, description, dueDate } = req.body;

        // Validate title
        if (!title || typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        // Create task in MongoDB
        const newTask = await Task.create({
            title,
            description,
            dueDate
        });

        res.status(201).json({
            message: "Task created successfully",
            task: newTask
        });

    } catch (error) {
        console.error("Error creating task:", error);

        res.status(500).json({
            message: "Server error while creating task"
        });
    }
};


// 2. GET ALL TASKS
const getAllTasks = async (req, res) => {
    try {
        const filter = {};

        // Optional filter: /api/tasks?completed=true
        if (req.query.completed !== undefined) {

            if (!["true", "false"].includes(req.query.completed)) {
                return res.status(400).json({
                    message: "Completed must be true or false"
                });
            }

            filter.isCompleted = req.query.completed === "true";
        }

        const tasks = await Task.find(filter);

        res.status(200).json({
            count: tasks.length,
            tasks
        });

    } catch (error) {
        console.error("Error fetching tasks:", error);

        res.status(500).json({
            message: "Server error while fetching tasks"
        });
    }
};


// 3. GET A SINGLE TASK BY ID
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);

    } catch (error) {
        console.error("Error fetching task:", error);

        res.status(400).json({
            message: "Invalid task ID"
        });
    }
};

// 4. UPDATE AN EXISTING TASK
const updateTask = async (req, res) => {
    try {
        const { title, description, isCompleted, dueDate } = req.body;

        // Check whether at least one field is provided
        if (Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: "Please provide task details to update"
            });
        }

        // Validate title if provided
        if (title !== undefined &&
            (typeof title !== "string" || !title.trim())) {
            return res.status(400).json({
                message: "Task title cannot be empty"
            });
        }

        // Validate isCompleted if provided
        if (isCompleted !== undefined &&
            typeof isCompleted !== "boolean") {
            return res.status(400).json({
                message: "isCompleted must be true or false"
            });
        }

        // Update task in MongoDB
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task: updatedTask
        });

    } catch (error) {
        console.error("Error updating task:", error);

        res.status(400).json({
            message: "Invalid task ID or update data"
        });
    }
};


// 5. DELETE A TASK
const deleteTask = async (req, res) => {
    try {
        const deletedTask = await Task.findByIdAndDelete(
            req.params.id
        );

        if (!deletedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully",
            task: deletedTask
        });

    } catch (error) {
        console.error("Error deleting task:", error);

        res.status(400).json({
            message: "Invalid task ID"
        });
    }
};

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
};