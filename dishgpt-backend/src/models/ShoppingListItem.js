import mongoose from "mongoose";

const shoppingListItemSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    checked: { type: Boolean, default: false },
  },
  { timestamps: true }
);

shoppingListItemSchema.index({ user: 1, name: 1 }, { unique: true });

export default mongoose.model("ShoppingListItem", shoppingListItemSchema);
