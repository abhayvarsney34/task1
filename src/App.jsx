import React from "react";
import MultiStepForm from "./MultiStepForm.jsx";

const App = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-slate-900/70 border border-slate-800 rounded-2xl shadow-2xl shadow-teal-500/20 backdrop-blur-md p-6 sm:p-8 text-slate-100">
        <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-6 tracking-tight">
          Multi Step Form
        </h2>
        <MultiStepForm />
      </div>
    </div>
  );
};

export default App;
