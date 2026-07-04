// const {smart} = require('webpack-merge')
// const baseConfig = require('./webpack.base')
// module.exports = smart(baseConfig, {
//   mode: 'development',
//   devtool: 'inline-source-map',
//   devServer: {
//     contentBase: './dist',
//     hot: true,
//     port: 3000,
//     historyApiFallback: true,
//     proxy: {
//       '/api': {
//         target: 'http://localhost:8080',
//         pathRewrite: {'^/api' : ''},
//         secure: false,
//         changeOrigin: true
//       }
//     }
//   },
// })
const {merge} = require('webpack-merge')
const baseConfig = require('./webpack.base')
module.exports = merge(baseConfig, {
  mode: 'development',
  devtool: 'inline-source-map',
  devServer: {
    // contentBase: './dist',
    hot: true,
    port: 3000,
    historyApiFallback: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        pathRewrite: {'^/api' : ''},
        secure: false,
        changeOrigin: true
      }
    }
  },
})