const crypto = require("crypto");

const password = "helo123";
const hash = crypto.createHash("sha256").update(password).digest("hex");
console.log(hash);