const freeMemory = OscillatorNode.freemem();
const freeMemoryGB = (freeMemory / (1024 ** 3).toFixed(2));

console.log(freeMemoryGB, "GB");