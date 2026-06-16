import EventEmitter from "events";

const myEmitter = new EventEmitter();

/// logic  what to do if user hit /trigger the event 
// myEmitter.on("luffy",()=>{
//     console.log("the event is running.....luffy");

// })

// ////hit/trigger the event which is "luffy"

// myEmitter.emit('luffy')
// myEmitter.emit('luffy')
// myEmitter.emit('luffy')
// myEmitter.emit('luffy')



myEmitter.on('loginData', (userInfo) => {
    console.log("the logedIn user name is ", userInfo);


});

myEmitter.emit("loginData", "neel");
myEmitter.emit("loginData", "sachin");
myEmitter.emit("loginData", "rohit");
myEmitter.emit("loginData", "dhoni");
myEmitter.emit("loginData", "virat");





////////////
/////
////////------- Learn Buffer AND Stream ---------------------///////////