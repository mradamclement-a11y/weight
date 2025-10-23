var data = {};
onEvent("WeightPredictor_predict", "click", function() {
    addPair(data, "Age", getText("Age_input"));
		addPair(data, "Gender", getText("Gender_dropdown"));
		addPair(data, "Heightm", getText("Heightm_input"));
		addPair(data, "Avg_BPM", getText("Avg_BPM_input"));
		addPair(data, "Dailymealsfrequency", getText("Dailymealsfrequency_input"));
    setText("WeightPredictor_prediction", '');
    getPrediction("Weight Predictor", "TQXnAzFvkZJZ", data, function(value) {
      setText("WeightPredictor_prediction", value);
    });
  });
