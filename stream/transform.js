import { Transform } from "node:stream";

const upperCase = new Transform({
    transform(chunk, encoding, callback) {
        this.push(chunk.toString().toUpperCase());
        callback();
    }
});

upperCase.on("data", (chunk) => {
    console.log(chunk.toString());
});
uppercase.erite("Hello node");
uppercCase.end();