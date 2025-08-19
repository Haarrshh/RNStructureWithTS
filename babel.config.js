module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ts', '.tsx', '.js', '.json'],
        alias:{
          '@features': './src/features',
          "@assets": "./src/assets",
          "@components": "./src/components",
          "@navigation": "./src/navigation",
          "@services": "./src/services",
          "@styles": "./src/styles",
          "@utils": "./src/utils",
        }
      }
    ]
  ]
};
