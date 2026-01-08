import Event from "../models/Event.js";

export const createEvent = async (req, res) => {
  try {
    const { title, description, date, time, children } = req.body;
    if (!title || !date) return res.status(400).json({ message: "title + date required" });
    const event = new Event({
      title, description, date, time, createdBy: req.user?.id || null, children: children || []
    });
    await event.save();
    res.json(event);
  } catch (err) { console.error(err); res.status(500).json({ message: "Server error" }); }
};

export const getEvents = async (req, res) => {
  try {
    const { date } = req.query;
    const filter = {};
    if (date) filter.date = date;
    const events = await Event.find(filter).populate("children", "name age");
    res.json(events);
  } catch (err) { console.error(err); res.status(500).json({ message: "Server error" }); }
};

export const getEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate("children", "name age");
    if (!event) return res.status(404).json({ message: "Not found" });
    res.json(event);
  } catch (err) { console.error(err); res.status(500).json({ message: "Server error" }); }
};

export const updateEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(event);
  } catch (err) { console.error(err); res.status(500).json({ message: "Server error" }); }
};

export const deleteEvent = async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: "deleted" });
  } catch (err) { console.error(err); res.status(500).json({ message: "Server error" }); }
};
