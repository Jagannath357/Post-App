import mongoose from "mongoose";

const chartSchema = new mongoose.Schema({
  name: { type: String, required: true },
  labels: { type: [String], default: [] }, // e.g. ["Jan","Feb"]
  data: { type: [Number], default: [] }, // e.g. [10,20]
  meta: { type: Object, default: {} }, // optional extra info
  createdAt: { type: Date, default: Date.now },
});

const Chart = mongoose.model("Chart", chartSchema);

export default Chart;
