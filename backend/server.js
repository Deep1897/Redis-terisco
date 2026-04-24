const express = require('express')
const cors= require("cors")
require('./src/connection/db')
const todoRpoutes=require('./src/routes/todoRoutes')



const app= express()

app.use(cors())
app.use(express.json())
app.use('/v1/api',todoRpoutes)
app.get('/',(req,res)=>{
res.send("server is running...")
})
const port = process.env.port || 5500

app.listen(port,()=>{
    console.log(`server is listining on port ${port}`)
})


