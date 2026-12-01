import util from "node:util";
import fs from "node:fs";

const readFileAsync = util.promisify(fs.readFile);

async function readData() {
    try {
        const data = await readFileAsync("data.txt", "utf-8");
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}

readData();