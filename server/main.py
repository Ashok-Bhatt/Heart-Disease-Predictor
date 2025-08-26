from fastapi import FastAPI
from fastapi.responses import JSONResponse

from Schemas.predicted_response import PredictedResponse
from Schemas.patient import Patient
from Models.predict import predict_output, model, MODEL_VERSION

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Heart Disease APi"}

@app.post("/predict", response_model=PredictedResponse)
def predict(data : Patient):
    
    user_input = {
        "Sex": data.sex,
        "ChestPainType": data.chest_pain_type,
        "RestingECG": data.resting_ecg,
        "ExerciseAngina": data.exercise_angina,
        "ST_Slope": data.st_slope,
        "Age": data.age,
        "RestingBP": data.resting_bp,
        "Cholesterol": data.cholesterol,
        "FastingBS": data.fasting_bs,
        "MaxHR": data.max_hr,
        "Oldpeak": data.oldpeak
    }

    try: 
        prediction = predict_output(user_input)
        return JSONResponse(status_code=200, content={'response': prediction})
    except Exception as e:
        return JSONResponse(status_code=500, content=str(e))