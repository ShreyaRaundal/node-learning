import { URL } from "url";
const myURL = new URL("https://example.com:3000/user?id=101&role=admin#profile");
for (const [key, value] of myURL.searchParams) {
    console.log(key, value);
}