// Setup:
/*
- Let's init or tsconfig file, and change the following:
* Set "target" to "es2018"
* Comment in ("moduleResolution": "node"). This simply tells TypeScript how our different files and inports will work together
* Set "outDir" to "./dist"
* Set "rootDir" to "./src"
* Enable sourcemaps if we want

- Let's install these packages:
* "express", and "body-parser" "npm i express body-parser --save". 
* A node types package "@types/node" to help TypeScript work with Node "npm i @types/node --save-dev". This package for example will get rid of the error we get from using "require". * Since we're using "express", lets also install a types package for it as well "npm i @types/express --save-dev", to getter better support using it. We notice here that there are still no auto completion, and some lack of support even after installing this types package. This is because of using "require" to import. But since we are using TypeScript, we can actually now use ES6 importing, and TypeScript will compile it correctly for us.
* We can also install a local version of TypeScript to have some version control. 

- Let's finally now create a package.json script ("start": "nodemon dist/app.js").
*/
