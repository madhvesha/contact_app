const {Schema,model}=require('mongoose')

const cntSchema=new Schema({
    first_name:{
        type:String,
        required:true
    },
    last_name:{
        type:String,
        required:true
    },
    phno:{
        type:Number,
        required:true
    },
    loc_type:{
        type:String,
        required:true,
        enum:['Sim','Mobile','Email']
    }
})
module.exports=model("contact",cntSchema)