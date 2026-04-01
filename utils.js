import { sub } from "./core/functions.js";
import os from "os";
import fs from "fs";

console.log("Welcome to the NodeJS server!");
console.log("Platform: " + os.platform());

let a = 1;
let b = 9;
console.log(sub(b, a));

for (let i = 0; i < 5; i++) {
  console.log(i);
}

const data = fs.readFileSync("test.txt", "utf8");
console.log("File content:", data);
