"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { User, FileText, Tag, Globe, MapPin, DollarSign, CheckCircle, Send } from "lucide-react";

const categories = ["Singer", "Dancer", "DJ", "Speaker"];
const languages = ["Hindi", "English", "Punjabi", "Marathi"];

const schema = z.object({
  name: z.string().min(2),
  bio: z.string().min(10),
  category: z.array(z.string()).min(1, "Select at least one category"),
  languages: z.array(z.string()).min(1, "Select at least one language"),
  fee: z.string().min(1),
  location: z.string().min(2),
});

export default function OnboardForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      category: [],
      languages: [],
    },
  });

  const selectedCategories = watch("category");
  const selectedLanguages = watch("languages");

  const toggleSelection = (field, value) => {
    const current = watch(field);
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    setValue(field, updated);
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Form submitted:", data);
    alert("Artist onboarded successfully! Welcome aboard! 🎉");
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-4">
            <User className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Join Our Artist Community
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Share your talent with the world. Fill out your profile to get started on your creative journey.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6">
            <h2 className="text-2xl font-bold text-white">Artist Profile Setup</h2>
            <p className="text-blue-100 mt-1">Tell us about yourself and your artistic skills</p>
          </div>

          <div className="p-8 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                  <User className="w-4 h-4 text-blue-600" />
                  Full Name
                </label>
                <input
                  {...register("name")}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200 text-gray-900 placeholder-gray-400"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm flex items-center gap-1 mt-2">
                    <span className="w-4 h-4 bg-red-100 rounded-full flex items-center justify-center text-xs">!</span>
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                  <MapPin className="w-4 h-4 text-green-600" />
                  Location
                </label>
                <input
                  {...register("location")}
                  placeholder="City, State"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-500/10 transition-all duration-200 text-gray-900 placeholder-gray-400"
                />
                {errors.location && (
                  <p className="text-red-500 text-sm flex items-center gap-1 mt-2">
                    <span className="w-4 h-4 bg-red-100 rounded-full flex items-center justify-center text-xs">!</span>
                    {errors.location.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                <FileText className="w-4 h-4 text-purple-600" />
                Bio & Experience
              </label>
              <textarea
                {...register("bio")}
                rows={4}
                placeholder="Tell us about your artistic journey, experience, and what makes you unique..."
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all duration-200 text-gray-900 placeholder-gray-400 resize-none"
              />
              {errors.bio && (
                <p className="text-red-500 text-sm flex items-center gap-1 mt-2">
                  <span className="w-4 h-4 bg-red-100 rounded-full flex items-center justify-center text-xs">!</span>
                  {errors.bio.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-4">
                <Tag className="w-4 h-4 text-orange-600" />
                Categories
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {categories.map((cat) => (
                  <div key={cat} className="relative">
                    <input
                      type="checkbox"
                      id={`category-${cat}`}
                      checked={selectedCategories.includes(cat)}
                      onChange={() => toggleSelection("category", cat)}
                      className="sr-only peer"
                    />
                    <label
                      htmlFor={`category-${cat}`}
                      className="flex items-center justify-center px-4 py-3 border-2 border-gray-200 rounded-xl cursor-pointer transition-all duration-200 peer-checked:border-orange-500 peer-checked:bg-orange-50 peer-checked:text-orange-700 hover:border-orange-300 hover:bg-orange-25 text-gray-700 font-medium text-center"
                    >
                      <span className="flex items-center gap-2">
                        {selectedCategories.includes(cat) && <CheckCircle className="w-4 h-4" />}
                        {cat}
                      </span>
                    </label>
                  </div>
                ))}
              </div>
              {errors.category && (
                <p className="text-red-500 text-sm flex items-center gap-1 mt-2">
                  <span className="w-4 h-4 bg-red-100 rounded-full flex items-center justify-center text-xs">!</span>
                  {errors.category.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-4">
                <Globe className="w-4 h-4 text-teal-600" />
                Languages
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {languages.map((lang) => (
                  <div key={lang} className="relative">
                    <input
                      type="checkbox"
                      id={`language-${lang}`}
                      checked={selectedLanguages.includes(lang)}
                      onChange={() => toggleSelection("languages", lang)}
                      className="sr-only peer"
                    />
                    <label
                      htmlFor={`language-${lang}`}
                      className="flex items-center justify-center px-4 py-3 border-2 border-gray-200 rounded-xl cursor-pointer transition-all duration-200 peer-checked:border-teal-500 peer-checked:bg-teal-50 peer-checked:text-teal-700 hover:border-teal-300 hover:bg-teal-25 text-gray-700 font-medium text-center"
                    >
                      <span className="flex items-center gap-2">
                        {selectedLanguages.includes(lang) && <CheckCircle className="w-4 h-4" />}
                        {lang}
                      </span>
                    </label>
                  </div>
                ))}
              </div>
              {errors.languages && (
                <p className="text-red-500 text-sm flex items-center gap-1 mt-2">
                  <span className="w-4 h-4 bg-red-100 rounded-full flex items-center justify-center text-xs">!</span>
                  {errors.languages.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                <DollarSign className="w-4 h-4 text-green-600" />
                Fee Range
              </label>
              <select 
                {...register("fee")} 
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-500/10 transition-all duration-200 text-gray-900 bg-white"
              >
                <option value="">Select your fee range</option>
                <option value="5000">Up to ₹5,000</option>
                <option value="10000">₹5,000 - ₹10,000</option>
                <option value="20000">₹10,000 - ₹20,000</option>
                <option value="30000">Above ₹20,000</option>
              </select>
              {errors.fee && (
                <p className="text-red-500 text-sm flex items-center gap-1 mt-2">
                  <span className="w-4 h-4 bg-red-100 rounded-full flex items-center justify-center text-xs">!</span>
                  {errors.fee.message}
                </p>
              )}
            </div>
          </div>

          <div className="bg-gray-50 px-8 py-6 border-t border-gray-100">
            <button
              onClick={handleSubmit(onSubmit)}
              disabled={isSubmitting}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 focus:ring-4 focus:ring-blue-500/25 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl flex items-center justify-center gap-2 min-w-[200px]"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Processing...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Submit Application
                </>
              )}
            </button>
            <p className="text-sm text-gray-500 mt-3">
              By submitting, you agree to our terms of service and privacy policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}