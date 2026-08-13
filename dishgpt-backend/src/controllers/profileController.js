import User from "../models/User.js";

// GET /api/profile
export async function getProfile(req, res) {
  res.json({ preferences: req.user.preferences, name: req.user.name, email: req.user.email });
}

// PUT /api/profile  { diet, skill, cuisines }
export async function updateProfile(req, res, next) {
  try {
    const { diet, skill, cuisines } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        preferences: {
          diet: diet ?? req.user.preferences.diet,
          skill: skill ?? req.user.preferences.skill,
          cuisines: cuisines ?? req.user.preferences.cuisines,
        },
      },
      { new: true }
    );
    res.json({ preferences: user.preferences });
  } catch (err) {
    next(err);
  }
}
