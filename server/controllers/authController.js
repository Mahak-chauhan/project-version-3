const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// ==========================================
// REGISTER USER
// ==========================================

const registerUser = async (req, res) => {

    try {

        const {
            name,
            email,
            password
        } = req.body;


        // Check if user already exists

        const existingUser =
            await User.findOne({
                email
            });


        if (existingUser) {

            return res.status(400).json({

                message:
                    "User already exists"

            });

        }


        // ==========================================
        // HASH PASSWORD
        // ==========================================

        const hashedPassword =
            await bcrypt.hash(
                password,
                10
            );


        // ==========================================
        // CREATE USER
        // ==========================================

        const user =
            await User.create({

                name,

                email,

                password:
                    hashedPassword

            });


        // ==========================================
        // DO NOT RETURN PASSWORD
        // ==========================================

        res.status(201).json({

            message:
                "User Registered Successfully",

            user: {

                id:
                    user._id,

                name:
                    user.name,

                email:
                    user.email

            }

        });


    } catch (error) {

        res.status(500).json({

            message:
                error.message

        });

    }

};


// ==========================================
// LOGIN USER
// ==========================================

const loginUser = async (req, res) => {

    try {

        const {
            email,
            password
        } = req.body;


        // ==========================================
        // FIND USER
        // ==========================================

        const user =
            await User.findOne({
                email
            });


        if (!user) {

            return res.status(400).json({

                message:
                    "User not found"

            });

        }


        // ==========================================
        // CHECK PASSWORD
        // ==========================================

        const isMatch =
            await bcrypt.compare(
                password,
                user.password
            );


        if (!isMatch) {

            return res.status(400).json({

                message:
                    "Invalid Credentials"

            });

        }


        // ==========================================
        // CREATE JWT
        // ==========================================

        const token =
            jwt.sign(

                {

                    id:
                        user._id,

                    email:
                        user.email

                },

                process.env.JWT_SECRET,

                {

                    expiresIn:
                        "1d"

                }

            );


        // ==========================================
        // LOGIN RESPONSE
        // ==========================================

        res.status(200).json({

            message:
                "Login Successful",

            token,

            user: {

                id:
                    user._id,

                name:
                    user.name,

                email:
                    user.email

            }

        });


    } catch (error) {

        res.status(500).json({

            message:
                error.message

        });

    }

};


// ==========================================
// GET PROFILE
// ==========================================

const getProfile = async (req, res) => {

    res.status(200).json({

        message:
            "Protected Profile Accessed Successfully",

        user:
            req.user

    });

};


// ==========================================
// EXPORT
// ==========================================

module.exports = {

    registerUser,

    loginUser,

    getProfile

};