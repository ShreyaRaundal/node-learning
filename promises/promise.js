import { readFile } from "node:fs";
import fs from "node:fs/promises";

async function readEmployee() {
    try {
        const data = await fs.readFile("employee.txt");
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}
readEmployee();