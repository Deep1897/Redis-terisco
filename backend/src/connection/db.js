const mongoose =require('mongoose')

const database=mongoose
.connect
('mongodb://softdeep065_db_user:Deep1234@ac-pebyfq7-shard-00-00.g7ahj4l.mongodb.net:27017,ac-pebyfq7-shard-00-01.g7ahj4l.mongodb.net:27017,ac-pebyfq7-shard-00-02.g7ahj4l.mongodb.net:27017/?ssl=true&replicaSet=atlas-y52h8h-shard-0&authSource=admin&appName=interview1').then(()=>{
    console.log("Database is connected")
})

module.exports=database