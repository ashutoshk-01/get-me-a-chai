import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: { type: String, default : null, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    username: { type: String, required: true, trim: true },
    profilepic: { type: String, default: null },
    coverpic: { type: String, default: null },
    razorpayid: {type: String, default: null},
    razorpaysecret: {type: String, default: null},
}, {
    timestamps: true, // This will automatically handle createdAt and updatedAt
    toJSON: { virtuals: true }, // Ensure virtuals are included when document is converted to JSON
    toObject: { virtuals: true } // Ensure virtuals are included when document is converted to object
});

// Add pre-save middleware to ensure username is set
userSchema.pre('save', function(next) {
    if (!this.username) {
        this.username = this.email.split('@')[0];
    }
    console.log('Saving user with username:', this.username); // Debug log
    next();
});

// Ensure the model isn't already defined
const User = mongoose.models.User || mongoose.model('User', userSchema);
export default User;
