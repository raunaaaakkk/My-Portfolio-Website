import Contact from "../models/Contact.js";

export async function submitContact(req, res, next) {
  try {
    const { name, email, message } = req.body;

    const contact = await Contact.create({ name, email, message });

    return res.status(201).json({
      message: "Message received. Thank you for reaching out.",
      id: contact._id,
    });
  } catch (err) {
    return next(err);
  }
}
