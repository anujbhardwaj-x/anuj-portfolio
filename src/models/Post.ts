import { Schema, models, model } from 'mongoose';
const PostSchema = new Schema({ title:String, slug:String, content:String, tags:[String], publishedAt:Date }, { timestamps:true });
const Post = models.Post || model('Post', PostSchema);
export default Post;
