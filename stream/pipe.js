import fs from "node:fs";
const readable = fs.createReadStream("index.txt");
const writeable = fs.createReadStream("output.txt");
readable.pipe(writeable);