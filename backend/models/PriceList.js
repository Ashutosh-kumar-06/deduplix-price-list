import mongoose from "mongoose";

const priceListSchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    plNumber: {
      type: String,
      required: true,
      index: true,
    },
    description: String,
    category: String,
    price: Number,
    vendor: String,
    status: {
      type: String,
      enum: ["active", "duplicate", "removed"],
      default: "active",
    },
    norm: String,
    createdBy: String,
  },
  { timestamps: true },
);

export default mongoose.model("PriceList", priceListSchema);
