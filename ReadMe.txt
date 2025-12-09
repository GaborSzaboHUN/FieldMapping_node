How to run: 

Make sure node.js is installed to your system -> https://nodejs.org
Check node version in the terminal -> node -v
Add the following to the package.json file -> "type": "module"
Add your the json feed to the root folder

Update the following line with your json feed -> const raw = fs.readFileSync("YOUR FEED.json", "utf-8")

--> RUN: node app.js
