const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
    topic: {
        type: String,
        required: [true, 'Topic is required'],
        trim: true
    },
    language: {
        type: String,
        required: [true, 'Language is required'],
        trim: true
    },
    date: {
        type: Date,
        required: [true, 'Date is required']
    },
    time: {
        type: String,
        required: [true, 'Time is required']
    },
    duration: {
        type: Number,
        required: [true, 'Duration is required'],
        min: [1, 'Duration must be at least 1 minute']
    },
    creator: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    participants: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    maxParticipants: {
        type: Number,
        default: 2,
        min: 2,
        max: 4
    },
    meetingLink: {
        type: String,
        required: true
    },
    isCustomLink: {
        type: Boolean,
        default: false
    },
    expiresAt: {
        type: Date,
        required: true
        // Removed TTL index - sessions are kept permanently for history
    }
}, {
    timestamps: true
});

// Middleware to calculate expiresAt before saving
sessionSchema.pre('validate', function(next) {
    if (this.date && this.time && this.duration) {
        // Parse date and time
        const [hours, minutes] = this.time.split(':').map(Number);
        const startDateTime = new Date(this.date);
        startDateTime.setHours(hours, minutes, 0, 0);
        
        // Add duration (in minutes)
        this.expiresAt = new Date(startDateTime.getTime() + this.duration * 60000);
    }
    next();
});

const Session = mongoose.model('Session', sessionSchema);

module.exports = Session;
