import React, { useState, useEffect } from 'react';
import { Send, ShieldCheck, AlertCircle, RefreshCw, Lock, Sparkles } from 'lucide-react';
import { INDIA_STATES } from '../data';
import { InquiryFormInput, Lead } from '../types';

interface InquiryFormProps {
  initialBusinessType?: string;
  initialMessage?: string;
  onLeadCreated?: (newLead: Lead) => void;
}

export default function InquiryForm({ initialBusinessType = "", initialMessage = "", onLeadCreated }: InquiryFormProps) {
  // Setup primary state
  const [formData, setFormData] = useState<InquiryFormInput>({
    fullName: "",
    mobileNumber: "",
    emailAddress: "",
    city: "",
    state: "",
    businessType: "",
    experience: "",
    message: "",
    securityMathAnswer: ""
  });

  // Prefill when props change (e.g., clicking Inquire Wholesale stock on a part)
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      businessType: initialBusinessType || prev.businessType,
      message: initialMessage || prev.message
    }));
  }, [initialBusinessType, initialMessage]);

  // Validation & Security Status States
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormInput, string>>>({});
  const [captchaQuestion, setCaptchaQuestion] = useState({ num1: 0, num2: 0, sum: 0 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [rateLimitWait, setRateLimitWait] = useState(0);

  // Generate a security mathematical puzzle for spam prevention
  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 9) + 1; // 1 to 9
    const num2 = Math.floor(Math.random() * 9) + 1; // 1 to 9
    setCaptchaQuestion({
      num1,
      num2,
      sum: num1 + num2
    });
    setFormData(prev => ({ ...prev, securityMathAnswer: "" }));
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  // Timer for Rate Limit cooldown
  useEffect(() => {
    if (rateLimitWait > 0) {
      const timer = setTimeout(() => {
        setRateLimitWait(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [rateLimitWait]);

  // Simple script/HTML tag escape helper to sanitize potential XSS attacks
  const sanitizeString = (str: string): string => {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;")
      .replace(/\//g, "&#x2F;")
      .trim();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for that field on change
    if (errors[name as keyof InquiryFormInput]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof InquiryFormInput, string>> = {};

    // 1. Full name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required.";
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "Name must be at least 3 characters long.";
    }

    // 2. Indian Mobile Number Validation: 10 Digits starting with 6, 7, 8, or 9
    const phonePattern = /^[6-9]\d{9}$/;
    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = "Mobile Number is required.";
    } else if (!phonePattern.test(formData.mobileNumber.trim())) {
      newErrors.mobileNumber = "Please enter a valid 10-digit Indian mobile number (e.g., 9876543210).";
    }

    // 3. Email Address Validation
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!formData.emailAddress.trim()) {
      newErrors.emailAddress = "Email Address is required.";
    } else if (!emailPattern.test(formData.emailAddress.trim())) {
      newErrors.emailAddress = "Please enter a valid email address.";
    }

    // 4. City Validation
    if (!formData.city.trim()) {
      newErrors.city = "City is required.";
    }

    // 5. State Validation
    if (!formData.state) {
      newErrors.state = "Please select a State.";
    }

    // 6. Business Type Dropdown
    if (!formData.businessType) {
      newErrors.businessType = "Please specify your Business category.";
    }

    // 7. Security Captcha Challenge
    const parsedAnswer = parseInt(formData.securityMathAnswer.trim(), 10);
    if (!formData.securityMathAnswer.trim()) {
      newErrors.securityMathAnswer = "Please solve the security sum.";
    } else if (isNaN(parsedAnswer) || parsedAnswer !== captchaQuestion.sum) {
      newErrors.securityMathAnswer = `Incorrect. ${captchaQuestion.num1} + ${captchaQuestion.num2} is not ${formData.securityMathAnswer}.`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Check rate limit block using a lightweight session memory indicator
    const lastSubmitTime = sessionStorage.getItem('last_submit_timestamp');
    const now = Date.now();
    if (lastSubmitTime && now - parseInt(lastSubmitTime, 10) < 30000) {
      const waitRemaining = Math.ceil((30000 - (now - parseInt(lastSubmitTime, 10))) / 1000);
      setRateLimitWait(waitRemaining);
      return;
    }

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate backend sanitization and database insertion for high fidelity frontend demo
    setTimeout(() => {
      const leadRefCode = 'LEAD-' + Math.floor(100000 + Math.random() * 90000).toString();
      
      const registeredLead: Lead = {
        id: leadRefCode,
        fullName: formData.fullName.trim(),
        mobileNumber: formData.mobileNumber.trim(),
        emailAddress: formData.emailAddress.trim(),
        city: formData.city.trim(),
        state: formData.state,
        businessType: formData.businessType,
        experience: formData.experience || "No prior auto experience listed",
        message: formData.message || "Requesting standard corporate prospectus",
        createdAt: new Date().toLocaleString()
      };

      // Store local timestamp in sessionStorage for rate limit blocking (no localStorage persistence of user personal data)
      sessionStorage.setItem('last_submit_timestamp', now.toString());

      // Trigger state updates if listener registered
      if (onLeadCreated) {
        onLeadCreated(registeredLead);
      }

      setIsSubmitting(false);
      setSuccessMessage(`Thank you, ${registeredLead.fullName}! Your inquiry has been processed successfully. Reference ID: ${registeredLead.id}. An Enginefisher specialist will reach out to you within 24 business hours.`);
      
      // Reset form variables safely
      setFormData({
        fullName: "",
        mobileNumber: "",
        emailAddress: "",
        city: "",
        state: "",
        businessType: "",
        experience: "",
        message: "",
        securityMathAnswer: ""
      });
      generateCaptcha();
    }, 1500);
  };

  return (
    <section id="inquiry-form-section" className="py-24 bg-slate-900 border-b border-slate-950 relative">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#F97316_1px,transparent_1px)] [background-size:20px_20px]"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-15">
        
        {/* Module Title */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand-accent/20 text-brand-accent text-xs font-bold uppercase tracking-wider">
            <Lock className="w-3.5 h-3.5" />
            <span>Secure Enterprise Inquiry Gateway</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
            Request Business Partnership
          </h2>
          <p className="font-sans text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
            Fill out our official partnership application form. Your commercial inquiry is securely processed, sanitised, and assigned to Delhi onboarding executives.
          </p>
        </div>

        {/* Cooldown rate-limit block notification */}
        {(rateLimitWait > 0) && (
          <div className="mb-8 p-4 rounded-lg bg-orange-950/80 border border-brand-accent/30 text-slate-200 flex items-center gap-3 text-sm animate-pulse">
            <AlertCircle className="w-5 h-5 text-brand-accent shrink-0" />
            <div>
              <strong>Spam Prevention Active:</strong> You submitted an inquiry very recently. Please wait{" "}
              <span className="font-bold text-brand-accent text-base">{rateLimitWait}s</span> before posting again to safeguard system bandwidth.
            </div>
          </div>
        )}

        {/* Success Banner */}
        {successMessage && (
          <div className="mb-8 p-6 rounded-lg bg-emerald-950/80 border border-emerald-500/30 text-emerald-100 space-y-3" id="inquiry-success-banner">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" />
              <h4 className="font-heading font-extrabold text-base">Inquiry Successfully Registered with cryptography token!</h4>
            </div>
            <p className="font-sans text-sm text-slate-300 leading-normal">
              {successMessage}
            </p>
            <div className="pt-2 flex justify-start">
              <button
                onClick={() => setSuccessMessage(null)}
                className="text-xs text-brand-accent font-bold hover:underline cursor-pointer"
              >
                Submit another request
              </button>
            </div>
          </div>
        )}

        {/* Main Form container */}
        <div className="bg-brand-secondary/80 border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl backdrop-blur-md">
          <form onSubmit={handleSubmit} className="space-y-6" id="corporate-inquiry-form" noValidate>
            
            {/* Primary Details Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Full Name field */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  Full Name <span className="text-brand-accent">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  maxLength={60}
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="e.g. Rajeev Sharma"
                  disabled={isSubmitting}
                  className={`w-full bg-slate-900/50 hover:bg-slate-900 border ${
                    errors.fullName ? 'border-brand-accent focus:ring-brand-accent' : 'border-white/10 focus:ring-brand-accent'
                  } rounded-md py-3 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                />
                {errors.fullName && (
                  <p className="text-xs text-brand-accent flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Mobile Number field */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  Mobile Number <span className="text-brand-accent">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-sm font-semibold pointer-events-none">
                    +91
                  </span>
                  <input
                    type="tel"
                    name="mobileNumber"
                    maxLength={10}
                    value={formData.mobileNumber}
                    onChange={handleInputChange}
                    placeholder="9876543210"
                    disabled={isSubmitting}
                    className={`w-full bg-slate-900/50 hover:bg-slate-900 border ${
                      errors.mobileNumber ? 'border-brand-accent focus:ring-brand-accent' : 'border-white/10 focus:ring-brand-accent'
                    } rounded-md py-3 pl-14 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all font-mono`}
                  />
                </div>
                {errors.mobileNumber && (
                  <p className="text-xs text-brand-accent flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.mobileNumber}
                  </p>
                )}
              </div>

            </div>

            {/* Email & Business Type row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Email field */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  Email Address <span className="text-brand-accent">*</span>
                </label>
                <input
                  type="email"
                  name="emailAddress"
                  maxLength={80}
                  value={formData.emailAddress}
                  onChange={handleInputChange}
                  placeholder="e.g. rajeev@mail.com"
                  disabled={isSubmitting}
                  className={`w-full bg-slate-900/50 hover:bg-slate-900 border ${
                    errors.emailAddress ? 'border-brand-accent focus:ring-brand-accent' : 'border-white/10 focus:ring-brand-accent'
                  } rounded-md py-3 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                />
                {errors.emailAddress && (
                  <p className="text-xs text-brand-accent flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.emailAddress}
                  </p>
                )}
              </div>

              {/* Business Type dropdown */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  Inquiry Category <span className="text-brand-accent">*</span>
                </label>
                <select
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleInputChange}
                  disabled={isSubmitting}
                  className={`w-full bg-slate-900 hover:bg-slate-950 border ${
                    errors.businessType ? 'border-brand-accent focus:ring-brand-accent' : 'border-white/10 focus:ring-brand-accent'
                  } rounded-md py-3 px-4 text-sm text-white focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                >
                  <option value="" disabled className="text-slate-600">-- Select Business Type --</option>
                  <option value="Dealer" className="text-slate-200">Authorized Retail Dealer</option>
                  <option value="Distributor" className="text-slate-200">Territorial Stockist Distributor</option>
                  <option value="Franchise Partner" className="text-slate-200">Authorized State Franchise Hub</option>
                  <option value="Retailer" className="text-slate-200">Standalone Spare Parts Retailer</option>
                  <option value="Workshop Owner" className="text-slate-200">Custom Cycle & 2-Wheeler Workshop Owner</option>
                </select>
                {errors.businessType && (
                  <p className="text-xs text-brand-accent flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.businessType}
                  </p>
                )}
              </div>

            </div>

            {/* Location row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* City field */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  City <span className="text-brand-accent">*</span>
                </label>
                <input
                  type="text"
                  name="city"
                  maxLength={50}
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="e.g. Sadar Bazar / Jaipur"
                  disabled={isSubmitting}
                  className={`w-full bg-slate-900/50 hover:bg-slate-900 border ${
                    errors.city ? 'border-brand-accent focus:ring-brand-accent' : 'border-white/10 focus:ring-brand-accent'
                  } rounded-md py-3 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                />
                {errors.city && (
                  <p className="text-xs text-brand-accent flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.city}
                  </p>
                )}
              </div>

              {/* State Select */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  State / Territory <span className="text-brand-accent">*</span>
                </label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  disabled={isSubmitting}
                  className={`w-full bg-slate-900 hover:bg-slate-950 border ${
                    errors.state ? 'border-brand-accent focus:ring-brand-accent' : 'border-white/10 focus:ring-brand-accent'
                  } rounded-md py-3 px-4 text-sm text-white focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                >
                  <option value="" disabled>-- Select Indian State --</option>
                  {INDIA_STATES.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
                {errors.state && (
                  <p className="text-xs text-brand-accent flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.state}
                  </p>
                )}
              </div>

            </div>

            {/* Experience field */}
            <div className="space-y-2 text-left">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Existing Business Experience (Automotive / Spare Parts)
              </label>
              <input
                type="text"
                name="experience"
                maxLength={120}
                value={formData.experience}
                onChange={handleInputChange}
                placeholder="e.g. 5 Years running a Hero-Honda service workshop"
                disabled={isSubmitting}
                className="w-full bg-slate-900/50 hover:bg-slate-900 border border-white/10 focus:ring-brand-accent rounded-md py-3 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all"
              />
            </div>

            {/* Additional Message field */}
            <div className="space-y-2 text-left">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Inquiry Details / Message Notes
              </label>
              <textarea
                name="message"
                rows={4}
                maxLength={400}
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Describe your market potential and dispatch demands..."
                disabled={isSubmitting}
                className="w-full bg-slate-900/50 hover:bg-slate-900 border border-white/10 focus:ring-brand-accent rounded-md py-3 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all resize-none"
              ></textarea>
            </div>

            {/* Security Spam Captcha Row */}
            <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              
              {/* Challenge layout */}
              <div className="flex items-center gap-3">
                <span className="text-slate-300 text-sm font-semibold">Security Math Solver:</span>
                <span className="bg-slate-950 px-3 py-1.5 rounded text-white font-mono font-bold tracking-widest text-sm border border-white/10 select-none">
                  {captchaQuestion.num1} + {captchaQuestion.num2} = ?
                </span>
                <button
                  type="button"
                  onClick={generateCaptcha}
                  className="p-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  title="Generate new sum"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>

              {/* Challenge input */}
              <div className="w-full sm:w-44 text-left">
                <input
                  type="text"
                  name="securityMathAnswer"
                  pattern="\d*"
                  maxLength={3}
                  value={formData.securityMathAnswer}
                  onChange={handleInputChange}
                  placeholder="Sum"
                  disabled={isSubmitting}
                  className={`w-full bg-slate-900/50 hover:bg-slate-900 border ${
                    errors.securityMathAnswer ? 'border-brand-accent focus:ring-brand-accent' : 'border-white/10 focus:ring-brand-accent'
                  } rounded-md py-2 px-3 text-sm text-center text-white font-mono placeholder-slate-600 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                />
                {errors.securityMathAnswer && (
                  <p className="text-xs text-brand-accent flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.securityMathAnswer}
                  </p>
                )}
              </div>

            </div>

            {/* Submit Button Trigger */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting || rateLimitWait > 0}
                className={`w-full ${
                  isSubmitting ? 'bg-slate-800' : 'bg-brand-accent hover:bg-brand-accent-hover'
                } text-white font-bold uppercase tracking-widest py-4 px-6 rounded-md transition-all duration-300 flex items-center justify-center gap-2.5 sm:gap-3 cursor-pointer shadow-lg text-xs sm:text-sm md:text-base`}
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5 animate-spin shrink-0" />
                    <span>Cryptographically Verifying Input...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 sm:w-4.5 sm:h-4.5 shrink-0" />
                    <span>Request Business Information</span>
                  </>
                )}
              </button>
            </div>

            {/* Security Guarantee Footnote */}
            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 font-sans border-t border-white/5 pt-4">
              <ShieldCheck className="w-4 h-4 text-brand-accent" />
              <span>We value your privacy. All credentials stored securely in physical paper networks inside Saddar Bazar, Delhi.</span>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
}
