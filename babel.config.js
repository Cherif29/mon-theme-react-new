module.exports = {
    presets: [
      ['@wordpress/babel-preset-default', {
        useBuiltIns: 'usage',
        corejs: 3
      }]
    ],
    plugins: [
      ['@babel/plugin-transform-class-properties', { loose: true }]
    ]
  };
  module.exports = {
    presets: [
      ['@babel/preset-env', {
        targets: "> 0.25%, not dead",
        useBuiltIns: "usage",
        corejs: 3
      }],
      '@babel/preset-react'
    ],
    plugins: [
      '@babel/plugin-transform-runtime'
    ]
  }