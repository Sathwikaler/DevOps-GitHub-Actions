const add = require("./app");

if (add(10, 20) === 30) {
    console.log("TEST PASSED");
} else {
    console.error("TEST FAILED");
    process.exit(1);
}
