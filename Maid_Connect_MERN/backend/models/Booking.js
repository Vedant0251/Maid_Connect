const mongoose = require('mongoose');

const bookingSchema = mongoose.Schema({
    customerName: {
        type: String,
        required: [true, 'Please add a customer name']
    },
    customerContact: {
        type: String,
        required: [true, 'Please add a customer contact']
    },
    bookingAddress: {
        roomNo: String,
        building: String,
        street: String,
        area: String,
        district: String,
        state: String,
        pincode: {
            type: String,
            required: true
        }
    },
    servicesRequested: {
        type: [String],
        required: true
    },
    scheduledDate: {
        type: Date,
        required: true
    },
    timeSlot: {
        type: String,
        required: true
    },
    assignedMaid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Maid'
    },
    bookingStatus: {
        type: String,
        enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
        default: 'Pending'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Booking', bookingSchema);
