import React, { useState } from 'react';
import { X, CheckCircle, ArrowRight, ShieldCheck } from '@phosphor-icons/react';

export default function TrialModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    fullName: '',
    workEmail: '',
    unitCount: '10 to 50 units',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name';
    }
    if (!formData.workEmail.trim()) {
      newErrors.workEmail = 'Please enter your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.workEmail)) {
      newErrors.workEmail = 'Please provide a valid email format';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulate clean API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 800);
  };

  const handleReset = () => {
    setIsSuccess(false);
    setFormData({ fullName: '', workEmail: '', unitCount: '10 to 50 units' });
    setErrors({});
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000000]/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-lg bg-[#1F1F1F] border border-[#313131] rounded-2xl p-6 sm:p-8 shadow-2xl">
        {/* Close Button */}
        <button
          type="button"
          onClick={handleReset}
          aria-label="Close dialog"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#272727] text-[#9B9B9B] hover:text-[#FFFFFF] hover:bg-[#313131] flex items-center justify-center transition-base cursor-pointer"
        >
          <X size={16} weight="bold" />
        </button>

        {isSuccess ? (
          <div className="text-center py-6 animate-in fade-in duration-300">
            <div className="w-12 h-12 rounded-full bg-[#10B981]/20 text-[#10B981] flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={28} weight="fill" />
            </div>
            <h3 id="trial-modal-title" className="heading-5 text-[#FFFFFF] mb-2">
              Your 14 day trial is ready
            </h3>
            <p className="body-4 text-[#9B9B9B] mb-6">
              We dispatched an activation link to <span className="text-[#FFFFFF]">{formData.workEmail}</span>. Follow the instructions to configure your portfolio.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="button-sm bg-[#FFFFFF] text-[#000000] py-2 px-3 rounded-lg mx-auto block cursor-pointer"
            >
              Close this window
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#272727] text-[#10B981] caption-4 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                Zero risk trial
              </div>
              <h3 id="trial-modal-title" className="heading-5 text-[#FFFFFF] mb-1">
                Start your 14 day free trial
              </h3>
              <p className="caption-1 text-[#9B9B9B]">
                Full feature access for your entire residential portfolio. No credit card required.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Name */}
              <div>
                <label htmlFor="fullName" className="caption-3 block text-[#FFFFFF] mb-1.5">
                  Full name
                </label>
                <input
                  id="fullName"
                  type="text"
                  placeholder="Elena Rostova"
                  value={formData.fullName}
                  onChange={(e) => {
                    setFormData({ ...formData, fullName: e.target.value });
                    if (errors.fullName) setErrors({ ...errors, fullName: null });
                  }}
                  className={`w-full bg-[#181818] border rounded-lg px-3.5 py-2.5 text-[#FFFFFF] body-4 focus:ring-2 focus:ring-white transition-base ${
                    errors.fullName ? 'border-[#EF4444]' : 'border-[#272727]'
                  }`}
                />
                {errors.fullName && (
                  <p className="caption-4 text-[#EF4444] mt-1">{errors.fullName}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="workEmail" className="caption-3 block text-[#FFFFFF] mb-1.5">
                  Work email
                </label>
                <input
                  id="workEmail"
                  type="email"
                  placeholder="elena@apexliving.com"
                  value={formData.workEmail}
                  onChange={(e) => {
                    setFormData({ ...formData, workEmail: e.target.value });
                    if (errors.workEmail) setErrors({ ...errors, workEmail: null });
                  }}
                  className={`w-full bg-[#181818] border rounded-lg px-3.5 py-2.5 text-[#FFFFFF] body-4 focus:ring-2 focus:ring-white transition-base ${
                    errors.workEmail ? 'border-[#EF4444]' : 'border-[#272727]'
                  }`}
                />
                {errors.workEmail && (
                  <p className="caption-4 text-[#EF4444] mt-1">{errors.workEmail}</p>
                )}
              </div>

              {/* Unit Count */}
              <div>
                <label htmlFor="unitCount" className="caption-3 block text-[#FFFFFF] mb-1.5">
                  Portfolio size
                </label>
                <select
                  id="unitCount"
                  value={formData.unitCount}
                  onChange={(e) => setFormData({ ...formData, unitCount: e.target.value })}
                  className="w-full bg-[#181818] border border-[#272727] rounded-lg px-3.5 py-2.5 text-[#FFFFFF] body-4 focus:ring-2 focus:ring-white transition-base cursor-pointer"
                >
                  <option value="10 to 50 units">10 to 50 residential units</option>
                  <option value="51 to 150 units">51 to 150 residential units</option>
                  <option value="151 to 500 units">151 to 500 residential units</option>
                  <option value="Over 500 units">Over 500 residential units</option>
                </select>
              </div>

              {/* Submit Button with B2 padding (8px top/bottom, 12px left/right) */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="button-md w-full bg-[#FFFFFF] text-[#000000] hover:bg-[#9B9B9B] active:scale-[0.98] py-2 px-3 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-base"
                >
                  {isSubmitting ? (
                    <span>Preparing your workspace...</span>
                  ) : (
                    <>
                      <span>Create free account</span>
                      <ArrowRight size={16} weight="bold" />
                    </>
                  )}
                </button>
              </div>

              <div className="pt-2 flex items-center justify-center gap-3 text-[#9B9B9B] caption-4">
                <span className="flex items-center gap-1">
                  <ShieldCheck size={14} weight="fill" className="text-[#10B981]" />
                  256 bit encryption
                </span>
                <span>·</span>
                <span>Cancel anytime</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

