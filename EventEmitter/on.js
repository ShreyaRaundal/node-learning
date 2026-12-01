const EventEmitter = required("events");
const eventEmitter = new EventEmitter();

eventEmitter.on("greet", () => {
    console.log("Hello welcome to nodejs ");
});

eventEmiiter.emit("greet");