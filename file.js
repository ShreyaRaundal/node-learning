import fs from "fs";
// fs.writeFileSync('./test.txt', 'hey there');
// console.log('Done');

// fs.writeFile("./test.txt","Hello world Async",(err)=>{})

// const result = fs.readFileSync("./contact.txt", "utf-8");
// console.log(result);

// fs.readFile("./contact.txt", "utf-8", (err, result) => {
//     if (err) {
//         console.log('Error', err);
//     } else {
//         console.log(result);
//     }
// })

// fs.readFile("./contact.txt", "utf-8", (err, result) => {
//     if (err) {
//         console.log("Error occured: ", err.message);
//         return;
//     }
//     console.log("File conten:", result);
// });



// fs.appendFile("./test.txt", new Date().getDate().toLocaleString());

// fs.appendFileSync("./test.txt", `${Date.now()} Hey There\n`);
// fs.appendFileSync("./test.txt", `${Date.now()} Hey There\n`);
// const updatedContent = fs.readFileSync("./test.txt", "utf-8");
// console.log(updatedContent);



// fs.cpSync("./test.txt", "./copys.txt");

// fs.unlinkSync("./copys.txt");

// console.log(fs.statSync("./test.txt"));
// fs.mkdirSync("my-docs");

// console.log('1 start');
// fs.readFile("data.txt", "utf-8", (err, data) => {
//     if (err) {
//         console.log(err);
//         return;
//     }
//     console.log(data);
// });
// console.log("2 end");

// fs.readFile('data.txt', "utf-8", (err, data) => {
//     if (err) throw err;
//     console.log(data);
// });


// async function readData() {
//     try {
//         const data = await fs.readFile(
//             "data.txt", "utf-8"
//         );
//         console.log(data);
//     } catch (error) {
//         console.log(error);
//     }
// }
// readData();


