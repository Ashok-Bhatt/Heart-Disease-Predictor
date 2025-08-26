from pydantic import BaseModel, Field
from typing import Dict

class Patient(BaseModel):
    first_name: str = Field(
        ...,
        description="First Name of the patient",
        example="Ashok",
    )
    last_name : str = Field(
        ...,
        description="Last Name of the patient",
        example="Bhatt",
    )
    sex: int = Field(
        ...,
        description="Sex of the patient, 0-Female 1-Male",
        example=1
    )
    chest_pain_type: int = Field(
        ...,
        description="Chest pain type: 0-Typical angina, 1-Atypical angina, 2-Non-anginal pain, 3-Asymptomatic",
        example=2
    )
    resting_ecg: int = Field(
        ...,
        description="Resting ECG results: 0-Normal, 1-ST-T wave abnormality, 2-Left ventricular hypertrophy",
        example=1
    )
    exercise_angina: int = Field(
        ...,
        description="Exercise-induced angina: 0-No, 1-Yes",
        example=0
    )
    st_slope: int = Field(
        ...,
        description="Slope of the peak exercise ST segment: 0-Up, 1-Flat, 2-Down",
        example=1
    )
    age: int = Field(
        ...,
        description="Age of the patient in years",
        example=54
    )
    resting_bp: int = Field(
        ...,
        description="Resting blood pressure (mm Hg)",
        example=130
    )
    cholesterol: int = Field(
        ...,
        description="Serum cholesterol (mg/dl)",
        example=246
    )
    fasting_bs: int = Field(
        ...,
        description="Fasting blood sugar > 120 mg/dl: 0-No, 1-Yes",
        example=0
    )
    max_hr: int = Field(
        ...,
        description="Maximum heart rate achieved",
        example=150
    )
    oldpeak: float = Field(
        ...,
        description="ST depression induced by exercise relative to rest",
        example=1.4
    )