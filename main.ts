// Swap the case of every ASCII letter; all other characters pass through.
import fs from "node:fs";

const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
// Only A-Z/a-z match, so digits, punctuation, and non-ASCII are untouched.
const output = text.replace(/[a-zA-Z]/g, (letter) => letter < "a" ? letter.toLowerCase() : letter.toUpperCase());
fs.writeFileSync("/output/" + name.replace(/\.in$/, ".out"), output);
