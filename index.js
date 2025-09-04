require('dotenv').config()

const express = require('express')
const cors = require('cors')
const db = require('./db.js')     // ./ for the file in home directory

const app = express();
const userRouts = require('./routs/users.js')
const authRouts = require('./routs/auth.js')
const auths = require('./middle/auth.js')
const {User} = require('./model/user.js')
app.use(cors());
app.use(express.json())

app.use('/api/users',userRouts)
app.use('/api/auth',authRouts)
//connect to db

db()
app.get('/',(_req,res) => {
    res.send("API running ")
})
//jwt token verify
app.get('/api/me',auths,async(req,res) =>{
    const me =await User.findById(req.user.id).select('-passwordHash');   // - this represent neglect .select('-passwordHash') do not give the password
    if(!me) return res.status(404).send("user not found")
    res.send(me)
})
const port = process.env.PORT || 4000
app.listen(port,() => console.log (`Listening on port ${port}`))