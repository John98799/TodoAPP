const express = require("express")
const router = require('express').Router()
const taskControllers = require('../controllers/taskController')


router.post('/', taskControllers.createTask)
router.get('/',taskControllers.getTask)


router.put('/:id', taskControllers.updateTasks)
router.delete('/:id', taskControllers.deleteTasks)


module.exports = router