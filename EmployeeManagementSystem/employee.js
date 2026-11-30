import fs from "node:fs";

async function getEmployee() {
    try {
        const data = await fs.readFile(
            "employee.json", "utf-8"
        );
        const employees = JSON.parse(data);
        console.log(employees);
    } catch (error) {
        console.log(error.message);

    }

}
getEmployee();