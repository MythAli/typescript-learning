// Webpack Dev Server:
/*
- Let's substitute the "start" script with "webpack-dev-server", and let's add the following configs:
*/

module.exports = {
  devServer: {
    port: 9000,
    static: {
      directory: path.resolve(__dirname, './'),
    },
    devMiddleware: {
      index: 'index.html',
      writeToDisk: true,
    },
  },
};
