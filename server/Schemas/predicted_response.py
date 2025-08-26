from pydantic import BaseModel, Field
from typing import Dict

class PredictedResponse(BaseModel):
    predicted_category: bool = Field(
        ...,
        description="Predicted Result of the heart disease. 0 means non heart disease and 1 means heart disease",
        example="0"
    )
    confidence: float = Field(
        ...,
        description="Confidence of the prediction made by ML Model. It lies between the range 0.00 to 1.00",
        example="0.78"
    )
    class_probabilities : Dict[str, float] = Field(
        ...,
        description="probability distribution across all possible classes",
        example={"0" : 0.7, "1" : 0.3}
    )