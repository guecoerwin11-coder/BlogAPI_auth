const express = require('express')
const router = express.Router()
const protect = require('../middleware/authProtect')
const {createSchema, updateSchema} = require('../schema/blogSchema')
const { 
    getBlogs,
    getBlog,
    createBlog,
    updateBlog,
    delBlog
} = require('../controllers/blogControllers')
const validate = require('../middleware/validate')

router.get('/', protect, getBlogs)
router.get('/:id', protect, getBlog)
router.post('/',    protect, validate(createSchema),  createBlog)
router.put('/:id', validate(updateSchema), protect, updateBlog)
router.delete('/:id', protect, delBlog)

module.exports = router