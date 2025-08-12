const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin')

module.exports = {
  mode: 'production', // Добавляем режим
  entry: './src/scripts/main.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js'
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader', 'postcss-loader']
      }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html', // Указываем правильный путь
      filename: 'index.html'
    })
  ],
  devServer: {
    static: {
      directory: path.resolve(__dirname, 'src'),
      publicPath: '/',
      watch: true
    },
    port: 3000,
    open: true,
    hot: true,
    devMiddleware: {
      publicPath: '/',
      mimeTypes: {
        css: ['text/css']
      },
      writeToDisk: true
    }
  }
}
