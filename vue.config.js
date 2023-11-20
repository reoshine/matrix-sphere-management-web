// vue.config.js
module.exports = {
  lintOnSave: false,
  devServer: {
    port: 8080,
    open: false,
    proxy: {
      '/adp-sso': {
        target: 'http://nginx:7001/adp-sso',
        changeOrigin: true,
        ws: true,
        pathRewrite: {
          '^/adp-sso': ''
        }
      },
      '/adp-management': {
        target: 'http://nginx:7004/adp-management',
        changeOrigin: true,
        ws: true,
        pathRewrite: {
          '^/adp-management': ''
        }
      }
    }
  }
}
