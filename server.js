const express = require('express');
const app = express();
const db = require('./db');
const passport = require('./auth')
const port =3000;
const bodyParser=require('body-parser');
app.use(bodyParser.json());
app.use(passport.initialize());
// const localAuth = passport.authenticate('local', { session: false })
// console.log("localAuth",localAuth)
//import Routes
const userRoutes=require('./routes/userRoutes');
//use Routes
console.log('JWT_SECRET:', process.env.JWT_SECRET);
app.use('/',userRoutes);

app.listen(port, () => {
    console.log(`Server is running on port number ${port}`);
})