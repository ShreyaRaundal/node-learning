import fs from "node.fs";
console.log("1 start");
const data = fs.readFileSync("employee.txt", "utf-8");
console.log(data);
console.log("2 End");