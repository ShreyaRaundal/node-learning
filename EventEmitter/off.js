import EventEmitter from "events";
const emitter = new EventEmitter();

function greet() {
    console.log("Hello");
}
emitter.on("Welcome", greet);
emitter.emit("Welcome");
emitter.off("Welcome", greet);
emitter.emit("welcome");