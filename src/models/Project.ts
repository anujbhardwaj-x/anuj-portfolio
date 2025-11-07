import { Schema, models, model } from 'mongoose';
const ProjectSchema = new Schema({ title:String, description:String, github:String, demo:String, images:[String], tags:[String] }, { timestamps:true });
const Project = models.Project || model('Project', ProjectSchema);
export default Project;
