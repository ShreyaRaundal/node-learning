import EventEmitter from "node:events";

const emitter = new EventEmitter();

emitter.on("user", (name, age) => {
    console.log(name);
    console.log(age);
});
// emitter.emit("user", "Shreya", 23);
emitter.removeAllListeners("Welcome");