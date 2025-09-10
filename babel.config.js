module.exports = function (api) {
  api.cache(false);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel"
    ],

    plugins: [
      [
        "module:react-native-dotenv",
        {
          envName: "APP_ENV",
          moduleName: "@env",
          path: ".env",
          blocklist: null,
          allowlist: null,
          blacklist: null,
          whitelist: null,
          safe: false,
          allowUndefined: false,
          verbose: false
        }
      ],
      [
        "module-resolver",
        {
          alias: {
            "@assets": ["./src/assets"],
            "@navigation": ["./src/navigation"],
            "@screens": ["./src/screens"],
            "@component": ["./src/components"],
            "@utils": ["./src/utils"],
            "@hook": ["./src/hooks"],
            "@store": ["./src/stores"]
          }
        }
      ],
      "react-native-reanimated/plugin",
      "@babel/plugin-proposal-export-namespace-from"
    ]
  };
};
