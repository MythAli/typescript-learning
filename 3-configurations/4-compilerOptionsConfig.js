// To create the tsconfig.json file use this command "tsc --init"
// compilerOptions
const config = {
  "compilerOptions": {
    "target": "es6",        // Specify ECMAScript

    "module": "commonjs",

    "lib": ["dom", "es6", "dom.iterbale", "scripthost", /*...*/],   // By default this will include all es6 features, like "Map()" for example, and it will also incliude all DOM APIs. If we comment it in, the defaults will go away, and we will have to specify them. The 4 we specified cover all the default ones incase we needed to add new things.

    "allowJs": true,        // Allow JavaScript files to be a part of your program. Use the `checkJS` option to get errors from these files.

    "checkJs": true,        // Enable error reporting in type-checked JavaScript files.

    "jsx": "preserve",      // To help us with React

    "declaration": true,    // Those two matter if we are shipping our library to other people
    "declarationMap": true,

    "sourceMap": true,      // Helps us with debugging. If we set this to true, and we run compiling again, we see that we will get "js.map" type files. These files act as a bridge, which is understood by modern browsers and their developer tools to connect the JavaScript files to the input files (TypeScript files). So now in the browser, in developer tools, under "soruces" we can also see our TypeScript Files, and we can add breakpoints and apply other debugging methods. (Make sure sourcemaps are enabled in browser)

    "outDir": "./dist",     // We normarlly would have seperate files, ones for TypeScript, and others for JavaScript. Here for example, "src" for ts and "dist" for js. So we use outDir to set the destination.

    "rootDir": "./src",     // Here we use rootDir to set the root folder. Typescript will also take the same structure we have in "src" and move to "dist". For example sub directories like "user" in this example

    "removeComments": true, // Remove comments, helps with file sizes

    "noEmit": true,         // If we don't want to compile, but just want to use TypeScript to check our code

    "downlevelIteration": true,   // It is an advanced option, that can help when compiling our code to older versions of JavaScript

    "noEmitOnError": true,  // Will not compile to JavaScript if we have errors

    "strict": true,         // Enable all strict type-checking options. If this is set to true, all the strict options will be true. If want to set some strict options and not others, we should comment this out, and comment in the ones we need to use.

    /* SOME STRICT OPTIONS *//*************************************/
    "noImplicitAny": true,        // It insures that we should be specific about our function's parameter types, no implicit parameters. 

    "strictNullChecks": true,     // Tells TypeScript to be strict about values that might potentially hold a null value

    "strictFunctionTypes": true,  // Enables strict checking of function types

    "strictBindCallApply": true,  // Be strict about function binding methods

    "noImplicitThis": true,       // Be strict about using the "this" keyword, if we use the "this" keyword in a place were it is not clear for example

    "alwaysStrict": true,         // Checks if the JavaScript files being generated are using strict mode

    "noUnusedLocals": true,       // Unused scoped variables

    "noUnusedParameters": true,   // Unused params

    "noImplicitReturns": true,    // If we have a function that sometimes returns something and sometimes doesn't, like if we have an if statement for returning

    "noFallthroughCasesInSwitch": true, // If a switch statement does not have "break;"
    /* SOME STRICT OPTIONS *//*************************************/

    
  },
};
