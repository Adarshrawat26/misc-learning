

console.log("Program started!");


setTimeout(() => {
  console.log("This message is displayed after 3 seconds (setTimeout).");
}, 3000);


let counter = 0;
const intervalId = setInterval(() => {
  counter++;
  console.log(`This message is displayed every 2 seconds (setInterval). Counter: ${counter}`);
  
 
  if (counter === 5) {
    clearInterval(intervalId);
    console.log("setInterval stopped after 5 iterations.");
  }
}, 2000);

console.log("Program is running...");
