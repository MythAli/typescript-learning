// Adding Production Workflow:
/*
- Let's create "webpack.config.prod.js", and copy the code we already have in the "webpack.config.js" file into there. Let's change the mode to "production", remove "devtool" because we won't need it, and remove "devServer".
- Let's add some plugins. First, the plugin that will clear everything in the dist folder before adding new files, which is the "CleanWebpackPlugin". Let's install it using "npm i --save-dev clean-webpack-plugin", import, and use it in the plugins array. Let's finally adjust our build script in our "package.json" file to ("build": "webpack --config webpack.config.prod.js").
*/
