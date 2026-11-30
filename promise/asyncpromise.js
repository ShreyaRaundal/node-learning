import fs from "node:fs/promises";

async function readData() {
    try {
        const data = await fs.readFile("data.txt", "utf-8");
        console.log(data);
    } catch (error) {
        console.log(error);
    }

}
readData();