import fs from "node:fs";

console.log("1 start");
fs.readFile("employee.txt", "utf-8", (err, data) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log(data);
});
console.log("2 End");