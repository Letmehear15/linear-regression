# Linear Regression — My First Machine Learning Project

This is my first machine learning model, and I am still learning. This project is a small experiment where I practice preparing data, training a simple model, and checking how well it makes predictions.

## What the project does

The TypeScript program learns to predict housing prices in California:

1. It reads examples from `data/california_housing_train.csv`.
2. It scales the values so the model can work with them more easily.
3. It trains a linear regression model by adjusting weights for the housing features and a bias.
4. It saves the learned parameters in `model.json`.
5. It tests the model with data from `data/california_housing_test.csv` and prints predictions and the average percentage error.

The model uses features such as location, housing age, rooms, population, and income. This is a learning project, not a tool for estimating the value of real homes.

## HTML reports and metrics

There are two HTML reports in the project root. Each shows 50 predictions:

- `linear-regression-simple-ru.html` — Russian report.
- `linear-regression-english.html` — English report.

Open either file in a web browser. The reports compare actual and predicted prices, show charts and the distribution of prediction errors, and let you filter or sort the results and download them as a CSV file. The reported metric is MAPE (Mean Absolute Percentage Error).

## How to run

You need Node.js installed.

```bash
npm install
npm start
```

This trains the model again, updates `model.json`, and prints the test results in the terminal. The starting weights are random, so results may vary slightly between runs.

Run the tests:

```bash
npm test
```

Build the TypeScript project:

```bash
npm run build
```

## Project structure

- `src/data/` — reads and prepares data, defines data types, and saves the model.
- `src/train/` — contains the model training loop.
- `src/mathUtils/` — calculates predictions, errors, and parameter updates.
- `src/predict/` — uses the trained model on test examples.
- `src/tests/` — tests for parts of the project.
- `data/` — CSV files for training and testing.
- `model.json` — saved weights, bias, and value ranges used for scaling.

This is my learning project, and I am gradually figuring out how machine learning and linear regression work.
