import fs from "fs";

const raw = fs.readFileSync("TJC_staging.json", "utf-8");
const data = JSON.parse(raw);

function collectKeys(obj, keys = new Set()) {
  if (Array.isArray(obj)) {
    obj.forEach((item) => collectKeys(item, keys));
  } else if (obj && typeof obj === "object") {
    Object.entries(obj).forEach(([k, v]) => {
      keys.add(k);
      collectKeys(v, keys);
    });
  }
  return keys;
}

const uniqueKeys = [...collectKeys(data)].sort();
console.log("Unique keys collected and sorted:", uniqueKeys.length);

// - - - - - - Save to file

fs.writeFile("mapping_key.txt", uniqueKeys.join("\n"), (err) => {
  if (err) throw err;
  console.log("Key saved as mapping_key.txt");
});
