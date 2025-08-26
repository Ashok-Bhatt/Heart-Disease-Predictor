import pickle
import pandas as pd

# Importing the ML Model
with open("Models/gradient_boost_model.pkl", "rb") as file:
    model = pickle.load(file)

# MLFlow
MODEL_VERSION = "1.0.0"

# Getting class labels from model
class_labels = model.classes_.tolist()

def predict_output(user_input: dict):

    df = pd.DataFrame([user_input])

    # Predicting the class
    predicted_class = model.predict(df)[0]
    probabilities = model.predict_proba(df)[0]
    confidence = max(probabilities)

    class_probs = dict(zip(map(lambda p : int(p), class_labels), map(lambda p : round(p, 4), probabilities)))

    return {
        "predicted_category" : int(predicted_class),
        "confidence" : round(confidence, 4),
        "class_probabilities" : class_probs,
    }