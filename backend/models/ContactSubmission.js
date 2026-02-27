const mongoose = require('mongoose');

const contactSubmissionSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, 'Full name is required'],
            trim: true
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            trim: true,
            lowercase: true,
            match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
        },
        countryCode: {
            type: String,
            default: 'IN +91'
        },
        phone: {
            type: String,
            default: ''
        },
        company: {
            type: String,
            default: ''
        },
        buildType: {
            type: String,
            default: ''
        },
        budget: {
            type: String,
            default: ''
        },
        timeline: {
            type: String,
            default: ''
        },
        details: {
            type: String,
            required: [true, 'Project details are required']
        },
        status: {
            type: String,
            enum: ['new', 'read', 'replied'],
            default: 'new'
        }
    },
    { timestamps: true }
);

contactSubmissionSchema.index({ createdAt: -1 });
contactSubmissionSchema.index({ email: 1 });
contactSubmissionSchema.index({ status: 1 });

module.exports = mongoose.model('ContactSubmission', contactSubmissionSchema);
