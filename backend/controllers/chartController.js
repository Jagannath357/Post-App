import Chart from "../models/ChartModel.js";

// GET /api/charts
export const getCharts = async (req, res, next) => {
  try {
    const charts = await Chart.find().sort({ createdAt: -1 });
    res.json(charts);
  } catch (err) {
    next(err);
  }
};

// GET /api/charts/:id
export const getChartById = async (req, res, next) => {
  try {
    const chart = await Chart.findById(req.params.id);
    if (!chart) return res.status(404).json({ message: "Chart not found" });
    res.json(chart);
  } catch (err) {
    next(err);
  }
};

// POST /api/charts
export const addChart = async (req, res, next) => {
  try {
    const { name, labels = [], data = [], meta = {} } = req.body;
    if (!name) return res.status(400).json({ message: "Name is required" });

    const chart = new Chart({ name, labels, data, meta });
    const created = await chart.save();
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

// PUT /api/charts/:id
export const updateChart = async (req, res, next) => {
  try {
    const chart = await Chart.findById(req.params.id);
    if (!chart) return res.status(404).json({ message: "Chart not found" });

    chart.name = req.body.name ?? chart.name;
    chart.labels = req.body.labels ?? chart.labels;
    chart.data = req.body.data ?? chart.data;
    chart.meta = req.body.meta ?? chart.meta;

    const updated = await chart.save();
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/charts/:id
export const deleteChart = async (req, res, next) => {
  try {
    const chart = await Chart.findById(req.params.id);
    if (!chart) return res.status(404).json({ message: "Chart not found" });

    await chart.remove();
    res.json({ message: "Chart removed" });
  } catch (err) {
    next(err);
  }
};
