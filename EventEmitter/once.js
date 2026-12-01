import EventEmitter from "events";

const emitter = new EventEmitter();

emitter.once("login", () => {
    console.log("User logged in");
});

emitter.emit("login");
emitter.emit("login");
emitter.emit("login");