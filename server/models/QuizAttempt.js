const mongoose = require("mongoose");

const quizAttemptSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: false
        },

        score: {
            type: Number,
            required: true
        },

        total: {
            type: Number,
            required: true
        },

        percent: {
            type: Number,
            required: true
        },

        time: {
            type: Number,
            required: true
        },

        category: {
            type: String,
            default: "General"
        },

        review: {
            type: Array,
            default: []
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("QuizAttempt", quizAttemptSchema);