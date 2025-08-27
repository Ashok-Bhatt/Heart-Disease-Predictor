import { FC, useState} from "react";
import {useForm} from "react-hook-form";
import axios from "axios";
import { serverBaseUrl } from "../config.ts";
import toast from "react-hot-toast";

const Predictor: FC = () => {

  interface FormInputs {
    first_name: string,
    last_name: string,
    sex: string,
    chest_pain_type: string,
    resting_ecg: string,
    exercise_angina : string,
    st_slope: string,
    age: number,
    cholesterol: number,
    resting_bp: number,
    fasting_bs: string,
    max_hr: number,
    oldpeak: number,
  }

  interface ResponseMessageType {
    predicted_category: boolean,
    confidence: number,
    class_probabilities : Record<string, number>
  }

  const onSubmit = async (data: FormInputs) => {

    const user_input = {
      first_name: data.first_name,
      last_name: data.last_name,
      sex: data.sex === "M" ? 1 : 0,
      chest_pain_type:
        data.chest_pain_type === "TA"
          ? 0
          : data.chest_pain_type === "ATA"
          ? 1
          : data.chest_pain_type === "NAP"
          ? 2
          : 3, // ASY
      resting_ecg:
        data.resting_ecg === "Normal"
          ? 0
          : data.resting_ecg === "ST"
          ? 1
          : 2, // LVH
      exercise_angina: data.exercise_angina === "Y" ? 1 : 0,
      st_slope:
        data.st_slope === "Up" ? 0 : data.st_slope === "Flat" ? 1 : 2, // Down
      age: data.age,
      resting_bp: data.resting_bp,
      cholesterol: data.cholesterol,
      fasting_bs: data.fasting_bs === "0" ? 0 : 1,
      max_hr: data.max_hr,
      oldpeak: data.oldpeak,
    };

    axios
    .post(
      `${serverBaseUrl}/predict`,
      user_input,
    )
    .then((res)=>{
      setResponseMessage(res.data.response);
      console.log(res.data.response);
      console.log(responseMessage);
    })
    .catch((error)=>{
      toast.error("Failed to get the response!")
      setResponseMessage(null);
    })
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormInputs>();

  const [responseMessage, setResponseMessage] = useState<ResponseMessageType | null>(null);

  return (
    <div className="flex flex-grow justify-center items-center bg-gray-50 dark:bg-gray-900 px-6 py-12 overflow-y-auto">
      <div className="w-full max-w-3xl bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 mt-60">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white text-center mb-8">
          Heart Disease Predictor
        </h1>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit(onSubmit)}>

          {/* First Name */}
          <div>
            <label className="block mb-2 text-gray-700 dark:text-gray-300">First Name</label>
            <input
              type="string"
              className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white"
              placeholder="Enter First Name"
              {...register("first_name", { required: "First Name is required"})}
            />
            {errors.first_name && <span className="text-red-500 text-xs">{errors.first_name.message}</span>}
          </div>

          {/* Last Name */}
          <div>
            <label className="block mb-2 text-gray-700 dark:text-gray-300">Last Name</label>
            <input
              type="string"
              className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white"
              placeholder="Enter Last Name"
              {...register("last_name", { required: "Last Name is required"})}
            />
            {errors.last_name && <span className="text-red-500 text-xs">{errors.last_name.message}</span>}
          </div>

          {/* Sex */}
          <div>
            <label className="block mb-2 text-gray-700 dark:text-gray-300">Sex</label>
            <select className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white" {...register("sex", { required: "Sex is required" })}>
              <option value="M">Male</option>
              <option value="F">Female</option>
            </select>
            {errors.sex && <span className="text-red-500 text-xs">{errors.sex.message}</span>}
          </div>

          {/* Chest Pain Type */}
          <div>
            <label className="block mb-2 text-gray-700 dark:text-gray-300">Chest Pain Type</label>
            <select className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white" {...register("chest_pain_type", { required: "Chest pain type is required" })}>
              <option value="TA">Typical Angina</option>
              <option value="ATA">Atypical Angina</option>
              <option value="NAP">Non-Anginal Pain</option>
              <option value="ASY">Asymptomatic</option>
            </select>
            {errors.chest_pain_type && <span className="text-red-500 text-xs">{errors.chest_pain_type.message}</span>}
          </div>

          {/* Resting ECG */}
          <div>
            <label className="block mb-2 text-gray-700 dark:text-gray-300">Resting ECG</label>
            <select className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white" {...register("resting_ecg", { required: "Resting ECG is required" })}>
              <option value="Normal">Normal</option>
              <option value="ST">ST-T Abnormality</option>
              <option value="LVH">Left Ventricular Hypertrophy</option>
            </select>
            {errors.resting_ecg && <span className="text-red-500 text-xs">{errors.resting_ecg.message}</span>}
          </div>

          {/* Exercise Angina */}
          <div>
            <label className="block mb-2 text-gray-700 dark:text-gray-300">Exercise Angina</label>
            <select className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white" {...register("exercise_angina", { required: "Exercise angina is required" })}>
              <option value="Y">Yes</option>
              <option value="N">No</option>
            </select>
            {errors.exercise_angina && <span className="text-red-500 text-xs">{errors.exercise_angina.message}</span>}
          </div>

          {/* ST Slope */}
          <div>
            <label className="block mb-2 text-gray-700 dark:text-gray-300">ST Slope</label>
            <select className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white" {...register("st_slope", { required: "ST Slope is required" })}>
              <option value="Up">Upsloping</option>
              <option value="Flat">Flat</option>
              <option value="Down">Downsloping</option>
            </select>
            {errors.st_slope && <span className="text-red-500 text-xs">{errors.st_slope.message}</span>}
          </div>

          {/* Age */}
          <div>
            <label className="block mb-2 text-gray-700 dark:text-gray-300">Age</label>
            <input
              type="number"
              className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white"
              placeholder="Enter age"
              {...register("age", { required: "Age is required", min: { value: 1, message: "Age must be positive" } })}
            />
            {errors.age && <span className="text-red-500 text-xs">{errors.age.message}</span>}
          </div>

          {/* Resting BP */}
          <div>
            <label className="block mb-2 text-gray-700 dark:text-gray-300">Resting BP</label>
            <input
              type="number"
              className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white"
              placeholder="mm Hg"
              {...register("resting_bp", { required: "Resting BP is required" })}
            />
            {errors.resting_bp && <span className="text-red-500 text-xs">{errors.resting_bp.message}</span>}
          </div>

          {/* Cholesterol */}
          <div>
            <label className="block mb-2 text-gray-700 dark:text-gray-300">Cholesterol</label>
            <input
              type="number"
              className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white"
              placeholder="mg/dl"
              {...register("cholesterol", { required: "Cholesterol is required" })}
            />
            {errors.cholesterol && <span className="text-red-500 text-xs">{errors.cholesterol.message}</span>}
          </div>

          {/* Fasting BS */}
          <div>
            <label className="block mb-2 text-gray-700 dark:text-gray-300">Fasting Blood Sugar</label>
            <select className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white" {...register("fasting_bs", { required: "Fasting blood sugar is required" })}>
              <option value="0">≤ 120 mg/dl</option>
              <option value="1"> 120 mg/dl</option>
            </select>
            {errors.fasting_bs && <span className="text-red-500 text-xs">{errors.fasting_bs.message}</span>}
          </div>

          {/* Max HR */}
          <div>
            <label className="block mb-2 text-gray-700 dark:text-gray-300">Max Heart Rate</label>
            <input
              type="number"
              className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white"
              placeholder="Enter max HR"
              {...register("max_hr", { required: "Max heart rate is required" })}
            />
            {errors.max_hr && <span className="text-red-500 text-xs">{errors.max_hr.message}</span>}
          </div>

          {/* Oldpeak */}
          <div>
            <label className="block mb-2 text-gray-700 dark:text-gray-300">Oldpeak</label>
            <input
              type="number"
              step="0.1"
              className="w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white"
              placeholder="ST depression"
              {...register("oldpeak", { required: "Oldpeak is required" })}
            />
            {errors.oldpeak && <span className="text-red-500 text-xs">{errors.oldpeak.message}</span>}
          </div>

          {/* Submit */}
          <div className="md:col-span-2 flex justify-center mt-6">
            <button
            disabled={isSubmitting}
              type="submit"
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl shadow-lg transition hover:cursor-pointer"
            >
              Predict Now
            </button>
          </div>
        </form>

        {responseMessage && <div className="w-full mt-2 text-center">
          <div className={responseMessage?.predicted_category ? "text-red-500" : "text-green-500"}>
            {responseMessage?.predicted_category ? "You could suffer from heart disease" : "You probably won't suffer from any of the heart disease."}
          </div>
          <div className="text-white">
            <span className="text-yellow-500">Confidence Score: </span>{responseMessage?.confidence}
          </div>
        </div>}
      </div>
    </div>
  );
};

export default Predictor;