module.exports = {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.jsx?$': 'babel-jest'
  },
  moduleFileExtensions: ['js', 'jsx', 'json'],
  testMatch: ['**/tests/jest/**/*.test.{js,jsx}'],
  setupFilesAfterSetup: [],
};
