import mongoose from 'mongoose'

export const  connectdb = async() =>{
    await mongoose.connect('mongodb+srv://kajal:17052007@cluster0.kygkra3.mongodb.net/?appName=Cluster0')
    console.log("db connected")
}