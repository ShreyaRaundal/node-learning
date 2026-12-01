const EventEmitter = required("events");
const myEmitter = new EventEmitter();
myEmitter.on("greet", function() {
    console.log("Event emitter great called")
})
myEmiiter.emit("greet");