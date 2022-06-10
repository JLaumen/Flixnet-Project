/*
Webpack configuration file.
*/

import url from "url";

export default {
  entry: "./src/index.jsx",
  output: {
    path: url.fileURLToPath(new URL("./dist", import.meta.url)),
    publicPath: "/dist/",
    filename: "bundle.js"
  },
  resolve: { extensions: [".js", ".jsx", "*"] },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /(node_modules|bower_components)/,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-env", "@babel/preset-react"],
            plugins: [
              [
                "babel-plugin-direct-import",
                {
                  modules: ["@mui/material", "@mui/icons-material"]
                }
              ],
              [
                "@babel/plugin-transform-runtime",
                {
                  "regenerator": true
                }
              ]
            ]
          }
        }
      },
      {
        test: /\.s[ac]ss$/,
        use: ["style-loader", "css-loader", "sass-loader"]
      }
    ]
  },
  devServer: {
    static: "public",
    port: 8080,
    proxy: { "/api": "http://localhost:8000" },
    hot: true,
    open: true,
    historyApiFallback: true
  }
};
