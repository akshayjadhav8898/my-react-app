const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const teamMemberSchema = new Schema(
    {
        name: {
            type: Schema.Types.ObjectId,
            ref: "Teams",
            required: true,
        },
        member: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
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

const TeamMembers = mongoose.model("TeamMember", teamMemberSchema);

module.exports = TeamMembers;
