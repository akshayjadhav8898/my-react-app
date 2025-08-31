const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const editHistorySchema = new Schema(
  {
    recordId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      required: true,
    },
    jsonData: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    tableName: {
      type: String,
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    editedAt: {
      type: Date,
      default: Date.now(),
    },
  },
  {
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        delete ret._id;
        delete ret.id;
        delete ret.__v;
        return ret;
      },
    },
    toObject: {
      virtuals: true,
      transform: (doc, ret) => {
        delete ret._id;
        delete ret.id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

const EditHistory = mongoose.model("EditHistory", editHistorySchema);

module.exports = EditHistory;
