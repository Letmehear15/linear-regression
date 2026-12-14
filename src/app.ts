import { getPreparedData } from "./data/prepareData.js";
import { saveModel } from "./data/saveModel.js";
import { predictHousePrice } from "./predict/predictHousePrice.js";
import { startTrain } from "./train/startTrain.js";

const root = async () => {
  const preparedData = getPreparedData();

  const trainedModel = startTrain(preparedData);

  if (!trainedModel) {
    return;
  }
  await saveModel(trainedModel);
  predictHousePrice();
};

root();
