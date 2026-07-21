import Job from "../models/Job.js";
import JobApplication from "../models/JobApplication.js";

// @desc    Get all active jobs
// @route   GET /api/jobs
// @access  Public
export const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ active: true }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get job by ID
// @route   GET /api/jobs/:id
// @access  Public
export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (job) {
      res.json(job);
    } else {
      res.status(404).json({ message: "Job not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a job listing
// @route   POST /api/jobs
// @access  Private/Admin
export const createJob = async (req, res) => {
  const { title, category, location, type, description, responsibilities, requirements } = req.body;

  try {
    const job = await Job.create({
      title,
      category,
      location,
      type,
      description,
      responsibilities: responsibilities || [],
      requirements: requirements || [],
    });

    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a job listing
// @route   PUT /api/jobs/:id
// @access  Private/Admin
export const updateJob = async (req, res) => {
  const { title, category, location, type, description, responsibilities, requirements, active } = req.body;

  try {
    const job = await Job.findById(req.params.id);

    if (job) {
      job.title = title || job.title;
      job.category = category || job.category;
      job.location = location || job.location;
      job.type = type || job.type;
      job.description = description || job.description;
      job.responsibilities = responsibilities !== undefined ? responsibilities : job.responsibilities;
      job.requirements = requirements !== undefined ? requirements : job.requirements;
      job.active = active !== undefined ? active : job.active;

      const updatedJob = await job.save();
      res.json(updatedJob);
    } else {
      res.status(404).json({ message: "Job not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a job listing
// @route   DELETE /api/jobs/:id
// @access  Private/Admin
export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (job) {
      await job.deleteOne();
      res.json({ message: "Job removed successfully" });
    } else {
      res.status(404).json({ message: "Job not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Apply to a job
// @route   POST /api/jobs/:id/apply
// @access  Public
export const applyToJob = async (req, res) => {
  const { applicantName, applicantEmail, coverLetter, resumeUrl } = req.body;

  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    const application = await JobApplication.create({
      jobId: job._id,
      jobTitle: job.title,
      applicantName,
      applicantEmail,
      coverLetter,
      resumeUrl: resumeUrl || "",
    });

    res.status(201).json({ message: "Application submitted successfully", application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all job applications
// @route   GET /api/jobs/applications
// @access  Private/Admin
export const getJobApplications = async (req, res) => {
  try {
    const applications = await JobApplication.find({}).sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
