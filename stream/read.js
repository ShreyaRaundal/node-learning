import fs from "node:fs";

const readable = fs.createReadStream("data.txt", {
    encoding: "utf8",
    highWaterMark: 10
});

readable.on("data", (chunk) => {
    console.log("Received chunk:", chunk);
});

readable.on("end", () => {
    console.log("Reading completed");
});

readable.on("error", (error) => {
    console.error(error);
});