import fs from "node:fs";
import { pipeline } from "node:stream/promises";

async function copyFile() {
    try {
        await pipeline(
            fs.createReadStream("input.txt"),
            fs.createWriteStream("output.txt")
        );

        console.log("File copied successfully");
    } catch (error) {
        console.error("Stream error:", error);
    }
}

copyFile();