import ShoppingListItem from "../models/ShoppingListItem.js";

// GET /api/shopping-list
export async function getShoppingList(req, res, next) {
  try {
    const items = await ShoppingListItem.find({ user: req.user._id }).sort({ createdAt: 1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
}

// POST /api/shopping-list  { items: ["Wheat flour", "Curd"] }
export async function addShoppingItems(req, res, next) {
  try {
    const { items } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "'items' must be a non-empty array of strings" });
    }

    const ops = items.map((name) => ({
      updateOne: {
        filter: { user: req.user._id, name },
        update: { $setOnInsert: { user: req.user._id, name, checked: false } },
        upsert: true,
      },
    }));
    await ShoppingListItem.bulkWrite(ops);

    const list = await ShoppingListItem.find({ user: req.user._id }).sort({ createdAt: 1 });
    res.status(201).json(list);
  } catch (err) {
    next(err);
  }
}

// PATCH /api/shopping-list/:id  { checked: true }
export async function updateShoppingItem(req, res, next) {
  try {
    const item = await ShoppingListItem.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { checked: req.body.checked },
      { new: true }
    );
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/shopping-list/:id
export async function deleteShoppingItem(req, res, next) {
  try {
    const item = await ShoppingListItem.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json({ message: "Item removed" });
  } catch (err) {
    next(err);
  }
}
