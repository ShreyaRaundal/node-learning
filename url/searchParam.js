import { URL } from "node:url";
const myURL = new URL("https://example.com:3000/user?id=101&role=admin#profile");
const params = myURL.searchParams;
console.log(params.get("id"));