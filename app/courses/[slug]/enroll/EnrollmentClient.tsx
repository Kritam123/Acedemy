"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Wallet,
  Building,
  Clock,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { Course } from "@/data/courses";

interface Props {
  course: Course;
}

export default function EnrollmentClient({ course }: Props) {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<
    "card" | "paypal" | "installments"
  >("card");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentScreenshot, setPaymentScreenshot] = useState<string | null>(
    null,
  );
  const [studentImage, setStudentImage] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    mode: "online",
    location: "",
    currentRole: "",
    experience: "",
    linkedin: "",
    motivation: "",
  });

  const handleScreenshotUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPaymentScreenshot(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStudentImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setStudentImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#FDFCFB] pt-32 pb-20 flex items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-3xl shadow-2xl border border-card-border max-w-lg w-full text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -mr-32 -mt-32" />

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
            className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 relative z-10"
          >
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </motion.div>

          <h2 className="text-3xl font-black text-text-dark font-[var(--font-heading)] mb-4 relative z-10">
            Enrollment Successful!
          </h2>
          <p className="text-text-muted mb-8 relative z-10">
            Welcome to{" "}
            <span className="font-bold text-text-dark">{course.title}</span>.
            We've sent your receipt and course access details to{" "}
            {formData.email}.
          </p>

          <Link
            href="/dashboard" // Assuming a dashboard route exists or will exist
            className="inline-flex w-full items-center justify-center bg-primary hover:bg-primary-dark text-white py-4 rounded-xl font-bold transition-all hover:shadow-lg relative z-10"
          >
            Go to My Dashboard
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFCFB] pt-24 pb-20 relative overflow-hidden">
      {/* Background Atmosphere */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-primary/5 via-primary/[0.02] to-transparent pointer-events-none" />
      <div className="absolute top-1/2 -left-24 w-96 h-96 bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Link
          href={`/courses/${course.slug}`}
          className="inline-flex items-center gap-2 text-text-muted hover:text-primary text-sm mb-10 transition-all hover:-translate-x-1 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:scale-110" />
          Back to Course Detail
        </Link>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Main Application Area (Left/Top) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-4xl lg:text-5xl font-black text-text-dark font-[var(--font-heading)] tracking-tight mb-4">
                Secure Enrollment
              </h1>
              <p className="text-text-muted text-lg">
                Complete your application for{" "}
                <span className="font-bold text-text-dark">{course.title}</span>
                .
              </p>
            </div>

            {/* Steps Indicator */}
            <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-wider mb-8">
              <div
                className={`flex items-center gap-2 ${step >= 1 ? "text-primary" : "text-text-muted"}`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 1 ? "bg-primary text-white" : "bg-light-bg border border-card-border"}`}
                >
                  1
                </div>
                Application Profile
              </div>
              <div className="w-8 h-[2px] bg-card-border" />
              <div
                className={`flex items-center gap-2 ${step >= 2 ? "text-primary" : "text-text-muted"}`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 2 ? "bg-primary text-white" : "bg-light-bg border border-card-border"}`}
                >
                  2
                </div>
                Payment
              </div>
            </div>

            <AnimatePresence mode="wait">
              {step === 1 ? (
                /* STEP 1: Application Form */
                <motion.form
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleNext}
                  className="bg-white rounded-3xl shadow-xl border border-card-border p-8 md:p-10"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-8 mb-10 pb-8 border-b border-card-border">
                    <div className="relative group mx-auto md:mx-0">
                      <div className="w-32 h-32 rounded-full border-4 border-primary/10 bg-light-bg overflow-hidden flex items-center justify-center relative transition-all group-hover:border-primary/30">
                        {studentImage ? (
                          <img
                            src={studentImage}
                            alt="Profile"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="text-text-muted flex flex-col items-center gap-1">
                            <ShieldCheck className="w-8 h-8 opacity-20" />
                            <span className="text-[10px] font-bold uppercase tracking-wider">
                              Photo
                            </span>
                          </div>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleStudentImageUpload}
                          className="absolute inset-0 opacity-0 cursor-pointer z-10"
                        />
                      </div>
                      <div className="absolute -bottom-2 -right-2 bg-primary text-white p-2 rounded-full shadow-lg border-2 border-white pointer-events-none group-hover:scale-110 transition-transform">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="text-center md:text-left space-y-1">
                      <h4 className="text-xl font-bold text-text-dark font-[var(--font-heading)]">
                        Student Profile Photo
                      </h4>
                      <p className="text-sm text-text-muted max-w-xs">
                        Upload a clear square photo of yourself. This will be
                        used for your course ID and student profile.
                      </p>
                      {!studentImage && (
                        <p className="text-xs text-primary font-bold mt-2 italic">
                          * Optional but recommended
                        </p>
                      )}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-text-dark font-[var(--font-heading)] mb-6 border-b border-card-border pb-4">
                    Personal Details
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-text-dark">
                        First Name*
                      </label>
                      <input
                        required
                        defaultValue={formData.firstName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            firstName: e.target.value,
                          })
                        }
                        className="w-full px-5 py-4 bg-light-bg border border-card-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-text-dark"
                        placeholder="Jane"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-text-dark">
                        Last Name*
                      </label>
                      <input
                        required
                        defaultValue={formData.lastName}
                        onChange={(e) =>
                          setFormData({ ...formData, lastName: e.target.value })
                        }
                        className="w-full px-5 py-4 bg-light-bg border border-card-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-text-dark"
                        placeholder="Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-text-dark">
                        Email Address*
                      </label>
                      <input
                        required
                        type="email"
                        defaultValue={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-5 py-4 bg-light-bg border border-card-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-text-dark"
                        placeholder="jane@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-text-dark">
                        Phone Number / Whatsapp Number*
                      </label>
                      <input
                        required
                        type="tel"
                        defaultValue={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-5 py-4 bg-light-bg border border-card-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-text-dark"
                        placeholder="+977-98..."
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-text-dark">
                        Preferred Mode*
                      </label>
                      <div className="grid grid-cols-2 gap-4">
                        {["online", "physical"].map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() =>
                              setFormData({ ...formData, mode: m as any })
                            }
                            className={`px-5 py-4 rounded-xl border font-bold capitalize transition-all ${
                              formData.mode === m
                                ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                                : "bg-light-bg text-text-muted border-card-border hover:border-primary/50"
                            }`}
                          >
                            {m === "physical" && (
                              <Building className="w-4 h-4 inline-block mr-2" />
                            )}
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-sm font-semibold text-text-dark">
                        Permanent Address*
                      </label>
                      <input
                        required
                        defaultValue={formData.location}
                        onChange={(e) =>
                          setFormData({ ...formData, location: e.target.value })
                        }
                        className="w-full px-5 py-4 bg-light-bg border border-card-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-text-dark"
                        placeholder="City, District, Province"
                      />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-text-dark font-[var(--font-heading)] mb-6 border-b border-card-border pb-4">
                    Professional Background
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-text-dark">
                        Current Role
                      </label>
                      <input
                        defaultValue={formData.currentRole}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            currentRole: e.target.value,
                          })
                        }
                        className="w-full px-5 py-4 bg-light-bg border border-card-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-text-dark"
                        placeholder="e.g. Software Engineer, Student"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-text-dark">
                        Years of Experience
                      </label>
                      <select
                        defaultValue={formData.experience}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            experience: e.target.value,
                          })
                        }
                        className="w-full px-5 py-4 bg-light-bg border border-card-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-text-dark appearance-none"
                      >
                        <option value="" disabled>
                          Select experience level
                        </option>
                        <option value="0-1">0 - 1 years</option>
                        <option value="1-3">1 - 3 years</option>
                        <option value="3-5">3 - 5 years</option>
                        <option value="5+">5+ years</option>
                      </select>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-text-dark font-[var(--font-heading)] mb-6 border-b border-card-border pb-4">
                    Motivation
                  </h3>
                  <div className="space-y-2 mb-10">
                    <label className="text-sm font-semibold text-text-dark">
                      Why do you want to join this course?*
                    </label>
                    <textarea
                      required
                      rows={4}
                      defaultValue={formData.motivation}
                      onChange={(e) =>
                        setFormData({ ...formData, motivation: e.target.value })
                      }
                      className="w-full px-5 py-4 bg-light-bg border border-card-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-text-dark resize-none"
                      placeholder="Tell us about your learning goals and what you hope to achieve..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-bold text-lg transition-all hover:shadow-lg hover:shadow-primary/30 group"
                  >
                    Continue to Payment
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.form>
              ) : (
                /* STEP 2: Payment options */
                <motion.form
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleSubmit}
                  className="bg-white rounded-3xl shadow-xl border border-card-border p-8 md:p-10"
                >
                  <div className="border-b border-card-border pb-4 mb-8">
                    <h3 className="text-2xl font-bold text-text-dark font-[var(--font-heading)]">
                      Pay with QR Code
                    </h3>
                    <p className="text-text-muted text-sm mt-1">
                      Scan the QR code below using any banking app or digital
                      wallet (eSewa, Khalti, etc.) to complete your enrollment.
                    </p>
                  </div>

                  {/* QR Code Display */}
                  <div className="flex flex-col items-center justify-center p-8 bg-light-bg rounded-3xl border-2 border-dashed border-primary/20 mb-8">
                    <div className="relative group">
                      <div className="absolute -inset-4 bg-primary/5 rounded-[2rem] blur-xl group-hover:bg-primary/10 transition-all" />
                      <div className="relative bg-white p-4 rounded-2xl shadow-xl border border-card-border">
                        <img
                          src="/images/qr-payment.jpeg"
                          alt="Payment QR Code"
                          className="w-64 h-64 object-contain rounded-lg"
                        />
                      </div>
                    </div>

                    <div className="mt-8 space-y-4 w-full max-w-sm">
                      <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-card-border shadow-sm">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                          1
                        </div>
                        <p className="text-sm text-text-dark font-medium">
                          Open your Payment App
                        </p>
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-card-border shadow-sm">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                          2
                        </div>
                        <p className="text-sm text-text-dark font-medium">
                          Scan the QR and pay{" "}
                          <span className="text-primary font-black">
                            {course.price}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Screenshot Upload Section */}
                  <div className="space-y-4 mb-8">
                    <label className="text-lg font-bold text-text-dark font-[var(--font-heading)] flex items-center gap-2">
                      Upload Payment Screenshot*
                      <span className="text-xs font-medium text-text-muted bg-primary/5 px-2 py-1 rounded-full">
                        Required
                      </span>
                    </label>
                    <div className="relative">
                      {paymentScreenshot ? (
                        <div className="relative rounded-2xl overflow-hidden border-2 border-primary/30 group">
                          <img
                            src={paymentScreenshot}
                            alt="Payment Proof"
                            className="w-full h-48 object-cover"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <button
                              type="button"
                              onClick={() => setPaymentScreenshot(null)}
                              className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full font-bold hover:bg-white/30 transition-all border border-white/30"
                            >
                              Reset Screenshot
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="relative">
                          <input
                            required
                            type="file"
                            accept="image/*"
                            onChange={handleScreenshotUpload}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          />
                          <div className="flex flex-col items-center justify-center p-8 bg-primary/5 rounded-2xl border-2 border-dashed border-primary/20 hover:bg-primary/10 transition-all group">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                              {/* Using Building as placeholder for upload icon if not imported, but let's assume we can add Camera or Upload if available */}
                              <ShieldCheck className="w-6 h-6" />
                            </div>
                            <p className="text-sm font-bold text-text-dark">
                              Click to upload screenshot
                            </p>
                            <p className="text-xs text-text-muted mt-1">
                              PNG, JPG up to 10MB
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-text-muted bg-green-500/5 text-green-700 p-4 rounded-xl mb-8 border border-green-500/20">
                    <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                    Secure encrypted transaction via Fonepay / SmartQR.
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || !paymentScreenshot}
                    className="w-full px-8 py-5 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold text-lg transition-all hover:shadow-xl hover:shadow-primary/30 relative overflow-hidden group disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    {isSubmitting
                      ? "Verifying Payment..."
                      : !paymentScreenshot
                        ? "Please upload screenshot"
                        : "I have paid, Complete Enrollment"}
                  </button>
                  <p className="text-center text-xs text-text-muted mt-4">
                    By confirming this purchase, you agree to our Terms of
                    Service & Refund Policy.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar Area (Right/Bottom) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 mt-8 lg:mt-0">
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-6 sm:p-8">
              <h3 className="text-xl font-bold text-text-dark font-[var(--font-heading)] mb-6 border-b border-card-border pb-4">
                Order Summary
              </h3>

              {/* Course Mini-Card */}
              <div className="flex gap-4 mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center text-white font-black text-2xl flex-shrink-0 shadow-lg">
                  {course.instructor.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-text-dark leading-tight mb-1">
                    {course.title}
                  </h4>
                  <p className="text-sm text-text-muted line-clamp-2 leading-relaxed">
                    {course.subtitle}
                  </p>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-text-dark">
                  <span className="text-text-muted">Original Price</span>
                  <span className="font-medium">$999</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Scholarship Applied</span>
                  <span className="font-medium">
                    - {course.price === "Free" ? "$999" : "Partial"}
                  </span>
                </div>

                <div className="pt-4 border-t border-card-border flex justify-between items-center">
                  <span className="font-bold text-lg text-text-dark">
                    Total
                  </span>
                  <span className="text-3xl font-black text-text-dark font-[var(--font-heading)]">
                    {course.price}
                  </span>
                </div>
              </div>

              {/* Guarantees */}
              <div className="space-y-4 pt-6 border-t border-card-border">
                <div className="flex items-center gap-3 text-sm text-text-muted">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  Lifetime access to course materials
                </div>
                <div className="flex items-center gap-3 text-sm text-text-muted">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  14-day money-back guarantee
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
