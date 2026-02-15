const path = require('path');

console.log(path.join(__dirname, 'index.js') );
console.log(path.join(__dirname, '..','..') );


const siteURL = 'https://www.google.com/search?q=nodejs+path&oq=nodejs+path&aqs=chrome..69i57j0i512l9.1228j0j7&sourceid=chrome&ie=UTF-8';

const url  = new URL(siteURL);
console.log(url);
