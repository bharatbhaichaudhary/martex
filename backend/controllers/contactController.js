import Contact from "../models/Contact.js";

// @desc    Submit contact form
// @route   POST /api/contacts
// @access  Public
export const submitContactForm = async (req, res) => {
  const { topic, name, email, message } = req.body;

  if (!topic || !name || !email || !message) {
    return res.status(400).json({ message: "Please fill all fields" });
  }

  try {
    const contact = await Contact.create({
      topic,
      name,
      email,
      message,
    });

    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all contact queries
// @route   GET /api/contacts
// @access  Private/Admin
export const getContactQueries = async (req, res) => {
  try {
    const queries = await Contact.find({}).sort({ createdAt: -1 });
    res.json(queries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a contact query
// @route   DELETE /api/contacts/:id
// @access  Private/Admin
export const deleteContactQuery = async (req, res) => {
  try {
    const query = await Contact.findById(req.params.id);

    if (query) {
      await query.deleteOne();
      res.json({ message: "Query removed successfully" });
    } else {
      res.status(404).json({ message: "Query not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
