module.exports = {
  httpAddress: "0.0.0.0",
  httpPort: 3000,
  httpSafePort: 3001,
  websocketPort: 3003,

  httpUnsafeOrigin: "http://localhost:3000",
  httpSafeOrigin:   "http://localhost:3001",

  blockPath: "/cryptpad/block",
  blobPath: "/cryptpad/blob",
  dataPath: "/cryptpad/data",
  filePath: "/cryptpad/datastore",

  secret: "changeme-to-a-random-string",
  logToStdout: true
};
