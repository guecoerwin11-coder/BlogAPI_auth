const Blog = require('../models/blog')
const mongoose = require('mongoose')

const getBlogs = async (req, res) => {
    try{
        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 3

        const skip = (page - 1) * limit

        const total = await Blog.countDocuments({user: req.user.id})

        const blogs = await Blog.find({user: req.user.id})
            .skip(skip)
            .limit(limit)
            .sort( { createdAt: -1 })

        res.status(200).json({
            total,
            page,
            limit,
            totalpage: Math.ceil(total / limit),
            blogs
        })

    }catch(err){
        res.status(500).json({messsage: err.messsage})
    }
}

const getBlog = async (req, res) => {
    try{
        if(!mongoose.Types.ObjectId.isValid(req.params.id)){
        return res.status(404).json({message: 'blog is not found'})
        }

        const blog = await Blog.findOne({_id: req.params.id, user: req.user.id})
        if(!blog){
            return res.status(404).json({message: "blog is not found"})
        }

        res.status(200).json(blog)
    }
    catch(err){
        res.status(500).json({message: err.message})
    }
}

const createBlog = async (req, res) => {
    try{
        const blog = await Blog.create(
            {
            title: req.body.title, 
            content: req.body.content,
            user: req.user.id
        }
        )

        res.status(201).json(blog)
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

const updateBlog = async (req, res) => {
    try{
        if(!mongoose.Types.ObjectId.isValid(req.params.id)){
        return res.status(404).json({message: 'blog is not found'})
        }

        const blog = await Blog.findOneAndUpdate(
            {_id: req.params.id, user: req.user.id},
            {title: req.body.title, content: req.body.content},
            {new:true, runValidators: true}
        )
        if(!blog){
            return res.status(404).json({message: "blog is not found"})
        }

        res.status(200).json({message: 'blog is updated', blog})

    }catch(err){
        res.status(500).json({message: err.message})
    }
}

const delBlog = async (req, res) => {
    try{
        if(!mongoose.Types.ObjectId.isValid(req.params.id)){
        return res.status(404).json({message: 'blog is not found'})
        }

        const blog = await Blog.findOneAndDelete({_id: req.params.id, user: req.user.id})
        if(!blog){
            return res.status(404).json({message: "blog is not found"})
        }

        res.status(200).json({message: 'blog content is deleted'})
    }
    catch(err){
        res.status(500).json({message: err.message})
    }
}

module.exports = {
    getBlogs,
    getBlog,
    createBlog,
    updateBlog, 
    delBlog,
}