module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    ['@babel/plugin-proposal-decorators', { legacy: true }],
    ['react-native-reanimated/plugin'],
    [
      'module-resolver',
      {
        root: ['.'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          // This needs to be mirrored in tsconfig.json
          '@images': './app/assets/images',
          '@hooks': './app/hooks/index.ts',
          '@theme': './app/theme',
          '@constants': './app/constants/index.ts',
          '@navigation': './app/navigation/index.ts',
          '@components': './app/components',
          '@configs': './app/configs',
          '@utils': './app/utils',
          '@modules': './app/modules',
          '@models': './app/models/index.ts',
          '@translations': './app/translations',
          '@assets': './app/assets',
          '@services': './app/services',
          '@redux-tl': './app/redux-tl/index.ts'
        }
      }
    ]
  ]
};
