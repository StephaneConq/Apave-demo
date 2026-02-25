const admin = require("firebase-admin");
const { getFirestore } = require("firebase-admin/firestore");

admin.initializeApp({
  credential: admin.credential.applicationDefault(),
});

const db = getFirestore("apave-demo");

module.exports = db;
