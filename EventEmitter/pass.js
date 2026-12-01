const EventEmitter = require('events');

const emitter = new EventEmitter();
emitter.on("userCreated", (name, age) => {
    console.log(`User:${name}`);
    console.log(`Age:${age}`);
});
emitter.emit("userCrearted", "shreya", 23);