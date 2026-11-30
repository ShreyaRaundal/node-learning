import fs from "node:fs";

const file = fs.readdirSync("./");
console.log(file);