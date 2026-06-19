const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phoneNumber: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    }
})
    userSchema.pre('save', async function () {
    const person = this;
    if (!person.isModified('password')) return 
    try {
        const salt = await bcrypt.genSalt(10);
        const hasPassword = await bcrypt.hash(person.password, salt);
        person.password = hasPassword;
      
    } catch (err) {
        throw err;
    }
})
userSchema.methods.comparePassword = async function(candidatePassword) {
    try {
        const isMatch = await bcrypt.compare(candidatePassword, this.password);
        return isMatch;
    } catch (err) {
        throw err;
    }
}
const userModel = new mongoose.model('user', userSchema, 'employee');
module.exports = userModel;