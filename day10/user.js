const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const schema = new Schema({
    username : String,
    age : Number,
    city : String,
    position : String
})

module.exports = mongoose.model("User", schema);