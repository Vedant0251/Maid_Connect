const mongoose = require('mongoose');

const maidSchema = mongoose.Schema({
    fullName: {
        type: String,
        required: [true, 'Please add a full name']
    },
    age: {
        type: Number,
        required: [true, 'Please add an age']
    },
    gender: {
        type: String,
        required: [true, 'Please add a gender']
    },
    maritalStatus: {
        type: String,
        required: [true, 'Please add marital status']
    },
    religion: {
        type: String,
        required: [true, 'Please add religion']
    },
    contact: {
        type: String,
        required: [true, 'Please add a contact number'],
        unique: true
    },
    address: {
        roomNo: String,
        buildingName: String,
        area: String,
        district: String,
        city: String,
        state: String,
        pincode: {
            type: String,
            required: [true, 'Please add a pincode'],
            index: true
        }
    },
    languages: {
        type: String,
        required: true
    },
    servicesProvided: {
        type: [String],
        enum: ['Cooking', 'Cleaning', 'Washing', 'JAPA', 'Full-Day', 'Nanny'],
        required: true
    },
    expectedSalary: {
        type: Number,
        required: true
    },
    experienceYears: {
        type: Number,
        required: true
    },
    documents: {
        profilePhotoUrl: String,
        aadharNumber: {
            type: String,
            required: true
        },
        isVerified: {
            type: Boolean,
            default: false
        }
    },
    availabilityStatus: {
        type: String,
        enum: ['Available', 'Booked', 'Unavailable'],
        default: 'Available'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Maid', maidSchema);
