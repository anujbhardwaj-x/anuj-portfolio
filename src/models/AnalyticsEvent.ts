import { Schema, models, model } from 'mongoose';
const AnalyticsSchema = new Schema({ path:String, userAgent:String, ts:Date }, { timestamps:true });
const AnalyticsEvent = models.AnalyticsEvent || model('AnalyticsEvent', AnalyticsSchema);
export default AnalyticsEvent;
