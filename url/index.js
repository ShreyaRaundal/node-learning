import { URL } from "node:url";
const myURL = new URL("https://example.com:3000/user?id=101&role=admin#profile");
console.log(myURL.protocol);
console.log(myURL.hostname);
console.log(myURL.port);
console.log(myURL.pathname);
console.log(myURL.search);
console.log(myURL.hash);
console.log(myURL.href);