import mongoose from "mongoose";
const postSchema = new mongoose.Schema({
    caption:{type:String, default:''},
    image:{type:String},
    video:{type:String},
    type:{type:String, enum:['image', 'video'], default:'image'},
    author:{type:mongoose.Schema.Types.ObjectId, ref:'User', required:true},
    likes:[{type:mongoose.Schema.Types.ObjectId, ref:'User'}],
    comments:[{type:mongoose.Schema.Types.ObjectId, ref:'Comment'}],
    tags:[{type:mongoose.Schema.Types.ObjectId, ref:'User'}],
    isArchived:{type:Boolean, default:false},
});
export const Post = mongoose.model('Post', postSchema);