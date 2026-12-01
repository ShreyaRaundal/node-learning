import fs from "node:fs";

const writeable = fs.createWriteStream("output.txt");
writeable.write("Hello");
writeable.write("Node.js");
writeable.write("Backend");

writeable.end();

writeable.on("finish", () => {
    console.log("write completed");
});

writeable.on("error", (error) => {
    console.log(error);
});