const admin = require("firebase-admin");
const path = require("path");

// Ajuste o nome se você renomeou seu JSON; por padrão: key.json
const serviceAccount = require(path.join(__dirname, "../serviceAccount/key.json"));

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();
module.exports = db;
