const jestExpoPreset = require('jest-expo/jest-preset');
const reanimatedResolver = require('react-native-reanimated/jest/resolver');
const presetResolver = require(jestExpoPreset.resolver);

module.exports = (request, options) =>
  reanimatedResolver(request, {
    ...options,
    defaultResolver: (req, opts) =>
      presetResolver(req, {
        ...opts,
        defaultResolver: options.defaultResolver,
      }),
  });