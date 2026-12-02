const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

// Listen for user registration
eventEmitter.on("userRegistered", (name) => {
    console.log(`New User Registered: ${name}`);
});

module.exports = eventEmitter;