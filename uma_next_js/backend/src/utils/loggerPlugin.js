function loggerPlugin(schema, modalName) {
  schema.pre("save", function (next) {
    console.log("about ot save this", this);
    return;
  });
  schema.pre("deleteOne", { document: true, query: false }, function (next) {
    console.log(`[${modalName}] Deleting document:`, this);
    next();
  });
  schema.post("findOneAndDelete", function (next) {
    const filter = this.getFilter();
    console.log("this", this);
    console.log(`[${modalName}] Pre-findOneAndDelete with filter:`, filter);
    // next();
  });
}
module.exports = loggerPlugin;
