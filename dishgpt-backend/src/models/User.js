import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },

    // Profile / Preferences page
    preferences: {
      diet: { type: [String], default: [] }, // e.g. ["Vegetarian", "High Protein"]
      skill: { type: String, enum: ["Beginner", "Intermediate", "Advanced"], default: "Beginner" },
      cuisines: { type: [String], default: [] }, // e.g. ["Indian", "Italian"]
    },

    // My Pantry — ingredient ids the user currently has
    pantry: { type: [String], default: [] },
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

// Never send password hash back in API responses
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

export default mongoose.model("User", userSchema);
