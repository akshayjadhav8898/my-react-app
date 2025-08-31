const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const clientDocumentsSchema = new Schema({
    documentName: {
        type: String,
        required: true,
    },
    documentFile: {
        type: String,
        required: true,
    },
    clientId: {
        type: Schema.Types.ObjectId,
        ref: "Client",
        required: true,
        select: false,
    },
    CreatedAt: { type: Date, default: Date.now },
    UpdatedAt: { type: Date, default: Date.now, select: false },
});

const ClientDocument = mongoose.model("ClientDocuments", clientDocumentsSchema);

module.exports = ClientDocument;
