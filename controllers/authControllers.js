const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/user')

const register = async (req, res) => {
    try{

        const { name, email, password} = req.body

        const isExist = await User.findOne({ email })
        if(isExist){
            return res.status(404).json({
                message: 'email is already exist'
            })
        }

        const salt = await bcrypt.genSalt(10)
        const hashPass = await bcrypt.hash(password, salt)

        const user = await User.create({
            name,
            email,
            password: hashPass
        })

        res.status(201).json({
            message: 'successfully register!',
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })

    }catch(err){
        res.status(500).json({message: err.message})
    }
}

const login = async (req, res) => {
    try{

        const { email, password } = req.body;


        const user = await User.findOne({ email })
        if(!user){
            return res.status(404).json({
                message: 'email is not register'
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(400).json({
                message: 'password is incorrect'
            })
        }

        const token = jwt.sign(
            {id: user._id, name: user.name},
            process.env.JWT_SECRET,
            {expiresIn: '2d'}
        )

        res.status(200).json({
            message: 'successfully login',
            token
        })
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

module.exports = {
    register,
    login
}