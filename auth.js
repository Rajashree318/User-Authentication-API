const passport = require('passport');
const localStrategy = require('passport-local').Strategy;
const Person = require('./modelSchema/userSchema')
passport.use(new localStrategy({
    usernameField: 'userName',
    passwordField: 'password'
  },async (username, password, done) => {
    try {
        const user = await Person.findOne({ userName: username });
        if (!user) {
            return done(null, false, { message: 'Incorrect Username' })
        }
         const isPasswordMatched = await user.comparePassword(password);
        if (isPasswordMatched) {
            return done(null, user, { message: 'Login Successfully' })
        } else {
            return done(null, false, { message: 'Incorrect Password' })
        }

    } catch (err) {
        done(err)
    }
}))

module.exports = passport;