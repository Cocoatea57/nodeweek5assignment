const express = require('express')
const mongoose = require('mongoose')

const app = express()
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/ex5').then(()=>{ console.log('database connected successfully')}
)
const UserSchema = new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String, required:true},
    phone:{type:String, required:true}
},{timestamps:true})

const Users = mongoose.model('Users', UserSchema)

app.post('/users', async (req,res) => {
    const{name, email,phone} = req.body
    try {
     const newUser =  await Users.create(req.body)
        console.log('user created successfully' )
        res.json({message:'user created successfully', newUser})

        
    } catch (error) {
        console.error(error, 'error creating user')
    }
})

app.get('/users', async(req,res) =>{
    try {
        const response = await Users.find()
        res.status(200).json({message:'users', response})
    } catch (error) {
        res.status(401).json({message:'failed fetch data'})
    }
})




app.listen(5002, ()=>{
    console.log('your backend is active')
})