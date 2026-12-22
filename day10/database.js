const mongoose = require("mongoose");

const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

async function main() {
  await mongoose.connect("mongodb+srv://arihantrajajr_db_user:jraa1234@cluster10.vfznevl.mongodb.net/");
}

module.exports = main;