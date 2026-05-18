
const express = require("express");
const router = express.Router();
const JobRequest = require("../models/JobRequest");

router.get("/", async (req, res) => {
  const { category, status } = req.query;

  let filter = {};

  if (category) filter.category = category;
  if (status) filter.status = status;

  const jobs = await JobRequest.find(filter).sort({ createdAt: -1 });
  res.json(jobs);
});

router.get("/:id", async (req, res) => {
  const job = await JobRequest.findById(req.params.id);

  if (!job) {
    return res.status(404).json({ message: "Job not found" });
  }

  res.json(job);
});

router.post("/", async (req, res) => {
  const job = await JobRequest.create(req.body);
  res.status(201).json(job);
});

router.patch("/:id", async (req, res) => {
  const job = await JobRequest.findById(req.params.id);

  if (!job) {
    return res.status(404).json({ message: "Job not found" });
  }

  job.status = req.body.status;
  await job.save();

  res.json(job);
});

router.delete("/:id", async (req, res) => {
  const job = await JobRequest.findById(req.params.id);

  if (!job) {
    return res.status(404).json({ message: "Job not found" });
  }

  await job.deleteOne();

  res.json({ message: "Job deleted" });
});

module.exports = router;
