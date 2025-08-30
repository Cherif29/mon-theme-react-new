const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const path = require('path');

module.exports = {
  ...defaultConfig,
  entry: {
    index: path.resolve(__dirname, 'src/index.js'),
    notreApproche: path.resolve(__dirname, 'src/components/NotreApproche.jsx'),
    educationalSection: path.resolve(__dirname, 'src/components/EducationalSection.jsx'),
    SmartLearnSection: path.resolve(__dirname, 'src/components/SmartLearnSection.jsx'),
    onlineCourse: path.resolve(__dirname, 'src/components/OnlineCourse.jsx'),
    statisticsDisplay: path.resolve(__dirname, 'src/components/StatisticsDisplay.jsx'),
    galerieMultimedia: path.resolve(__dirname, 'src/components/GalerieMultimedia.jsx'),
    planningAteliers: path.resolve(__dirname, 'src/components/PlanningAteliers.jsx'),
    chatbotDialogflow: path.resolve(__dirname, 'src/components/ChatbotDialogflow.jsx'), // ✅ Important
  },
  output: {
    ...defaultConfig.output,
    path: path.resolve(__dirname, 'build'),
    filename: '[name].js',
  },
  module: {
    ...defaultConfig.module,
    rules: [
      ...defaultConfig.module.rules,
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
        include: path.resolve(__dirname, 'assets/css'),
      },
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-react'],
          },
        },
      },
      {
        test: /\.(png|jpg|gif|svg)$/,
        type: 'asset/resource',
        generator: {
          filename: 'assets/images/[name][ext]',
        },
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/,
        type: 'asset/resource',
        generator: {
          filename: 'assets/fonts/[name][ext]',
        },
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx', '.css'],
    alias: {
      Components: path.resolve(__dirname, 'src/components/'),
      Styles: path.resolve(__dirname, 'assets/css/'),
    },
  },
  externals: {
    react: 'React',
    'react-dom': 'ReactDOM',
  },
};
