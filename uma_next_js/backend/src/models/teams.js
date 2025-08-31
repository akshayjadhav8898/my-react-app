const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const teamsSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
        },
        displayName: {
            type: String,
            required: true,
        },
    },
    {
        toJSON: {
            virtuals: true,
            transform: (doc, ret) => {
                delete ret.id;
                delete ret.__v;
                return ret;
            },
        },
        toObject: {
            virtuals: true,
            transform: (doc, ret) => {
                delete ret.id;
                delete ret.__v;
                return ret;
            },
        },
    }
);

const Teams = mongoose.model("Teams", teamsSchema);

module.exports = Teams;
