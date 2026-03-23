const User = require('../models/auth.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt')

const authService = {};


authService.register = async (data) => {
    try {
        const { email, password } = data;

        const isExist = await User.findOne({email});
        if(isExist){
            throw new Error("user with this email alredy exist");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            email,
            password: hashedPassword,
            isVerified: true
        }

        const user = await User.create(newUser)

        const token = jwt.sign({email: user.email, userId: user._id}, process.env.JWT_SECRET, { expiresIn: '1d'})

        return {
            message: "user registered Sucessfully",
            data: {
                email: user.email,
                token: token
            }
        }


    } catch (error) {
        throw error
    }
}

authService.login = async (data) => {
    try {
        const { email, password } = data;

        const user = await User.findOne({email});

        if(!user){
            throw new Error("Invalid credentials")
        }

        const compare = await bcrypt.compare(password, user.password)

        if(!compare){
            throw new Error('Invalid credentials')
        }

        user.lastLoginAt = new Date();
        await user.save();


        const token = jwt.sign({email: user.email, userId: user._id}, process.env.JWT_SECRET, {expiresIn: '1d'})
        return {
            message: "Login Sucessfully",
            data: {
                email: user.email,
                token
            }
        }
    } catch (error) {
        throw error
    }
}


module.exports = authService;




