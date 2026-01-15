import React, { useState } from "react";
import Step1Personal from "./Step1Personal.jsx";
import Step2Address from "./Step2Address.jsx";
import Step3Review from "./Step3Review.jsx";

// Multi-step form with step-wise validation and controlled navigation
const MultiStepForm = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const [formData, setFormData] = useState({
    personalInfo: {
      firstName: "",
      lastName: "",
      email: ""
    },
    addressInfo: {
      address: "",
      city: "",
      pincode: ""
    }
  });

  const handleChange = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const validateStep1 = () => {
    const { firstName, lastName, email } = formData.personalInfo;
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return firstName.trim() !== "" && lastName.trim() !== "" && emailRegex.test(email);
  };

  const validateStep2 = () => {
    const { address, city, pincode } = formData.addressInfo;
    const pinRegex = /^\d{6}$/;
    return address.trim() !== "" && city.trim() !== "" && pinRegex.test(pincode);
  };

  const isStepValid = () => {
    if (currentStep === 1) return validateStep1();
    if (currentStep === 2) return validateStep2();
    return true;
  };

  const handleSubmit = () => {
    if (validateStep1() && validateStep2()) {
      console.log("Submitted Data:", formData);
      alert("Form Submitted Successfully ✅");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-medium text-slate-300">
          Step {currentStep} of 3
        </p>
        <div className="flex gap-1.5">
          {[1, 2, 3].map((step) => (
            <div
              key={step}
              className={[
                "h-2 w-8 rounded-full transition-all duration-300",
                step <= currentStep
                  ? "bg-teal-400"
                  : "bg-slate-700"
              ].join(" ")}
            />
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5">
        {currentStep === 1 && (
          <Step1Personal data={formData.personalInfo} onChange={handleChange} />
        )}

        {currentStep === 2 && (
          <Step2Address data={formData.addressInfo} onChange={handleChange} />
        )}

        {currentStep === 3 && <Step3Review data={formData} />}
      </div>

      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-100 shadow-sm transition hover:bg-slate-800 hover:border-slate-500 disabled:opacity-40 disabled:cursor-not-allowed"
          disabled={currentStep === 1}
          onClick={() => setCurrentStep((prev) => prev - 1)}
        >
          Back
        </button>

        {currentStep < 3 && (
          <button
            type="button"
            className="ml-auto inline-flex items-center justify-center rounded-lg bg-teal-500 px-5 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-teal-500/40 transition hover:bg-teal-400 disabled:bg-slate-700 disabled:text-slate-300 disabled:shadow-none disabled:cursor-not-allowed"
            disabled={!isStepValid()}
            onClick={() => setCurrentStep((prev) => prev + 1)}
          >
            Next
          </button>
        )}

        {currentStep === 3 && (
          <button
            type="button"
            className="ml-auto inline-flex items-center justify-center rounded-lg bg-emerald-500 px-5 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-emerald-500/40 transition hover:bg-emerald-400 disabled:bg-slate-700 disabled:text-slate-300 disabled:shadow-none disabled:cursor-not-allowed"
            disabled={!(validateStep1() && validateStep2())}
            onClick={handleSubmit}
          >
            Submit
          </button>
        )}
      </div>
    </div>
  );
};

export default MultiStepForm;
