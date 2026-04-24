const mongoose=require('mongoose')

const todoModel=new mongoose.Schema({
name:{
    type:"String"
},
role:{
    type:"string"
},
address:{
    type:"string"
}
})

module.exports=mongoose.model('todo',todoModel)

