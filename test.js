const mongoose = require("mongoose");

const uri =
  "mongodb+srv://anandnarayanan2003_db_user:Anandabhi%404345@cluster0.umczmgi.mongodb.net/backendintern?retryWrites=true&w=majority&appName=Cluster0";

mongoose
  .connect(uri)
  .then(() => {
    console.log("✅ Connected");
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });