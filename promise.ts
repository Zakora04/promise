import os from "os";
import path from "path";
import process from "process";
import { Buffer } from "buffer";

console.log("os", os.platform());
console.log("cores", os.cpus());
console.log("Free Memory", os.freemem() / 1024 / 1024, "MB");

let p = new Promise((resolve, reject) => {
  if (os.freemem() / 1024 / 1024 == 2) {
    resolve("Success");
  } else {
    reject("Failed");
  }
});

p.then((message) => {
  console.log("This is in the then " + message);
}).catch((message) => {
  console.log("This is in the catch " + message);
});
