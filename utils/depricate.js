import util from "node:util";

const message = util.deprecate(
    () => {
        console.log("Old function executed");
    },
    "Use newFunction instead"
);
oldFunction();