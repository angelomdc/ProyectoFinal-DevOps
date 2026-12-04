module.exports = {
  testEnvironment: 'node',
  collectCoverageFrom: ['src/app.js', 'src/database.js'],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 80,
      lines: 80,
      statements: 80
    }
  }
};
