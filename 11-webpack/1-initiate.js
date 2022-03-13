// Intro
/*
- So far we've been using TypeScript to compile our TypeScript code to JavaScript. And we can use Webpack to compile and bundle that generated JavaScript code. But it would be way better if Webpack could do both for us. For that let's install a few things:
"npm i --save-dev webpack webpack-cli webpack-dev-server ts-loader typescript"
* ts-loader: To teach Webpack how to compile TS files to JS files.
* typescript: We already installed TypeScript globally, but it's always good to also install it in our project so that we have a certian version saved that we're using for this particular project. Now if we ever change our global TypeScript version, and that change could break something in our code, our code won't break because we still have the correct local version.

- Let's check our "tsconfig.json" file, and see if we're ok with our "target", "module", "outDir", and we should comment out "rootDir" because now Webpack will handle that.
*/

const tsconfig = {
  target: 'es6',
  module: 'es2015',
  outDir: './dist',
  // "rootDir": "./src"
};

/*
- Now let's create our "webpack.config.js", and add our entry point "./src/app.ts".
- Now Webpack will look through "app.ts", and look through what modules its importing, than look through what modules those modules are importing and so on... 
NOTE: We have to remove the ".js" at the end of the imports. They were mandatory before, but now with Webpack they actually shouldn't be there because Webpack adds that ".js" to the imports and checks for the files, and if we also add it, it will become ".js.js".
- Let's go back to our webpack.config.file and some more stuff:
* filename
* path: Should be the same as the "outDir" in "tsconfig.json", but it does need to be an absolute path, so we need to imort and use "path"
* rules: We need to add the rule for TS files to use "ts-loader"
* extensions: To tell Webpack what files to look for
* devtool: Set to 'inline-source-map'. This will tell Webpack that there will be generated sourcemaps already, which it just extract and wire up correctly to the bundle it generates, so whilst we get such a bundle, we still have the good developer experience. These already generated sourcemaps come from TypeScript, so we have to make sure that in the "tsconfig.json" file, "sourceMap" is set to true.

- Now let's go to our "package.json" and add a new script from using Webpack ("build": "webpack"). And finally let's make sure we are importing the correct file "bundle.js" in our "index.html"
*/
const path = require('path');

module.exports = {
  entry: './src/app.ts',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
  },
  devtool: 'inline-source-map',
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: ['.ts', '.js'],
  },
};
