import User from "../models/User.js";

// GET /api/pantry
export async function getPantry(req, res) {
  res.json({ pantry: req.user.pantry });
}

// POST /api/pantry  { pantry: ["potato", "onion", ...] }  -- replaces the list
export async function setPantry(req, res, next) {
  try {
    const { pantry } = req.body;
    if (!Array.isArray(pantry)) {
      return res.status(400).json({ message: "'pantry' must be an array of ingredient ids" });
    }
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { pantry },
      { new: true }
    );
    res.json({ pantry: user.pantry });
  } catch (err) {
    next(err);
  }
}
