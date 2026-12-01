import util from "node:util";

async function getUser() {
    return { id: 1, name: "Shreya" };
}

const getUserCallback = util.callbackify(getUser);

getUserCallback((error, user) => {
    if (error) {
        console.log(error);
    } else {
        console.log(user);
    }
});