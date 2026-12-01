const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function setupProxy(app) {
  app.use(createProxyMiddleware("/graphql", {
    target: process.env.GRAPHQL_PROXY_TARGET || "http://localhost:8082",
    changeOrigin: true,
  }));
};
