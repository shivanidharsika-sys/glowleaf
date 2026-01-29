
import React, { useState } from 'react';
import { QuizState, RecommendationResult } from '../types';
import { getPersonalizedRoutine } from '../services/geminiService';

interface SkinQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SkinQuizModal: React.FC<SkinQuizModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [quizState, setQuizState] = useState<QuizState>({
    skinType: '',
    concerns: [],
    goals: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RecommendationResult | null>(null);

  if (!isOpen) return null;

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const routine = await getPersonalizedRoutine(quizState);
      setResult(routine);
      setStep(4);
    } catch (error) {
      console.error("Failed to fetch routine", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleConcern = (concern: string) => {
    setQuizState(prev => ({
      ...prev,
      concerns: prev.concerns.includes(concern)
        ? prev.concerns.filter(c => c !== concern)
        : [...prev.concerns, concern]
    }));
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative bg-soft-cream w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="p-8 md:p-12 overflow-y-auto">
          {step < 4 && (
            <div className="mb-8 flex justify-between items-center">
              <div className="flex space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className={`h-1.5 w-12 rounded-full transition-all ${i <= step ? 'bg-sage-dark' : 'bg-gray-200'}`} />
                ))}
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-black">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-serif mb-4">What's your skin type?</h2>
              <p className="text-gray-500 mb-8">This helps us choose the right texture and base for your products.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Oily', 'Dry', 'Combination', 'Sensitive', 'Normal'].map(type => (
                  <button
                    key={type}
                    onClick={() => setQuizState({ ...quizState, skinType: type })}
                    className={`p-6 text-left rounded-2xl border transition-all ${quizState.skinType === type ? 'bg-soft-sage border-sage-dark' : 'bg-white border-gray-100 hover:border-sage-dark'}`}
                  >
                    <span className="font-medium text-lg">{type}</span>
                  </button>
                ))}
              </div>
              <div className="mt-10 flex justify-end">
                <button
                  disabled={!quizState.skinType}
                  onClick={handleNext}
                  className="px-8 py-3 bg-gray-900 text-white rounded-full font-medium disabled:opacity-50"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-serif mb-4">Any specific concerns?</h2>
              <p className="text-gray-500 mb-8">Select all that apply to target your ritual.</p>
              <div className="flex flex-wrap gap-3">
                {['Acne', 'Fine Lines', 'Dark Spots', 'Dullness', 'Redness', 'Pores', 'Texture'].map(concern => (
                  <button
                    key={concern}
                    onClick={() => toggleConcern(concern)}
                    className={`px-6 py-3 rounded-full border transition-all ${quizState.concerns.includes(concern) ? 'bg-soft-blush border-pink-200' : 'bg-white border-gray-100'}`}
                  >
                    {concern}
                  </button>
                ))}
              </div>
              <div className="mt-10 flex justify-between">
                <button onClick={handleBack} className="text-gray-500 font-medium">Back</button>
                <button
                  disabled={quizState.concerns.length === 0}
                  onClick={handleNext}
                  className="px-8 py-3 bg-gray-900 text-white rounded-full font-medium"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-serif mb-4">What is your main goal?</h2>
              <p className="text-gray-500 mb-8">Tell us what "glowing skin" means to you.</p>
              <textarea
                value={quizState.goals}
                onChange={(e) => setQuizState({ ...quizState, goals: e.target.value })}
                placeholder="e.g. I want to look rested and minimize morning puffiness..."
                className="w-full h-32 p-4 rounded-2xl border border-gray-100 focus:border-sage-dark outline-none transition-all resize-none"
              />
              <div className="mt-10 flex justify-between">
                <button onClick={handleBack} className="text-gray-500 font-medium">Back</button>
                <button
                  disabled={!quizState.goals || loading}
                  onClick={handleSubmit}
                  className="px-8 py-3 bg-gray-900 text-white rounded-full font-medium flex items-center"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Creating Ritual...
                    </>
                  ) : 'Generate My Ritual'}
                </button>
              </div>
            </div>
          )}

          {step === 4 && result && (
            <div className="animate-in zoom-in-95 duration-700">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-serif text-sage-dark">{result.routineName}</h2>
                  <p className="text-gray-600 mt-2">{result.description}</p>
                </div>
                <button onClick={onClose} className="text-gray-400 hover:text-black">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6 mb-8">
                {result.steps.map((s, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-white border border-gray-50 shadow-sm">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-soft-sage text-sage-dark flex items-center justify-center font-bold text-sm">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{s.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{s.action}</p>
                      <p className="text-xs text-sage-dark font-medium mt-2 italic">Product suggestion: {s.productHint}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-2xl bg-soft-blush/30 border border-soft-blush italic text-sm text-gray-700">
                <span className="font-bold block mb-1 not-italic text-pink-800">Expert Tip:</span>
                "{result.expertTip}"
              </div>

              <div className="mt-10 flex gap-4">
                <button className="flex-1 py-4 bg-gray-900 text-white rounded-full font-medium hover:bg-black transition-all">
                  Shop this Routine
                </button>
                <button onClick={onClose} className="flex-1 py-4 border border-gray-200 rounded-full font-medium hover:bg-gray-50">
                  Save PDF
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SkinQuizModal;
