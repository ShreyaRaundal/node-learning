import util from "util";
const user = {
    name: "shreya",
    skills: {
        backend: ["Node.js", "Express"],
        frontend: ["react", "angular"]
    }
};
console.log(util.inspect(user, {
    depth: null,
    colors: true
}));