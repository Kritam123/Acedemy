"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  User,
  Mail,
  Phone,
  GraduationCap,
  ArrowRight,
  Loader2,
  Calendar,
  MapPin,
  Upload,
  FileText,
  Info,
  QrCode,
  Image as ImageIcon,
  X
} from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";

export default function EnrollPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "",
    preferredMode: "online",
    qualification: "",
    address: "",
    sop: "",
    linkedin: "",
  });

  // Payment Proof State
  const [paymentScreenshot, setPaymentScreenshot] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);

  useEffect(() => {
    if (slug) loadCourse();
  }, [slug]);

  async function loadCourse() {
    try {
      const res = await fetch(`/api/courses/by-slug/${slug}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setCourse(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPaymentScreenshot(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshotPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!course) return;
    if (!screenshotPreview) {
      alert("Please upload your payment screenshot to complete enrollment.");
      return;
    }

    setSubmitting(true);
    
    // Split full name
    const names = formData.fullName.trim().split(" ");
    const firstName = names[0] || "";
    const lastName = names.slice(1).join(" ") || " ";

    const payload = {
      courseId: course.id,
      firstName,
      lastName,
      email: formData.email,
      phone: formData.phone,
      mode: formData.preferredMode,
      location: formData.address,
      currentRole: formData.qualification,
      experience: "N/A", // Default or add field
      linkedin: formData.linkedin || "N/A",
      motivation: formData.sop,
      studentImage: "", // Optional or add field
      paymentScreenshot: screenshotPreview, // Sending base64
    };

    try {
      const res = await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Enrollment failed");
      }
      
      setSuccess(true);
    } catch (err: any) {
      alert(err.message || "Enrollment failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-light-bg">
      <Loader2 className="w-12 h-12 animate-spin text-primary" />
    </div>
  );

  if (!course) return <div>Course not found</div>;

  return (
    <main className="min-h-screen bg-[#FDFCFB] pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href={`/courses/${slug}`} className="p-2 hover:bg-white rounded-xl border border-transparent hover:border-card-border transition-all">
            <ArrowLeft className="w-5 h-5 text-text-muted" />
          </Link>
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-primary mb-1 block">Course Enrollment</span>
            <h1 className="text-3xl font-black font-[var(--font-heading)] text-text-dark">{course.title}</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            {/* Section 1: Personal Details */}
            <div className="bg-white rounded-3xl border border-card-border p-8 shadow-xl shadow-primary/5 relative overflow-hidden">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <User className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-text-dark">Student Information</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-dark uppercase tracking-wider ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                    <input
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Full name as per citizenship"
                      className="w-full pl-11 pr-5 py-3.5 rounded-xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-dark uppercase tracking-wider ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                    <input
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="example@gmail.com"
                      className="w-full pl-11 pr-5 py-3.5 rounded-xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-dark uppercase tracking-wider ml-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                    <input
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+977-98..."
                      className="w-full pl-11 pr-5 py-3.5 rounded-xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
                    />
                  </div>
                </div>


                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-dark uppercase tracking-wider ml-1">Gender</label>
                  <select
                    name="gender"
                    required
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full px-5 py-3.5 rounded-xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm appearance-none bg-white"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-dark uppercase tracking-wider ml-1">Preferred Mode</label>
                  <select
                    name="preferredMode"
                    required
                    value={formData.preferredMode}
                    onChange={handleChange}
                    className="w-full px-5 py-3.5 rounded-xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm appearance-none bg-white font-bold text-primary"
                  >
                    <option value="online">Online</option>
                    <option value="physical">Physical</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-dark uppercase tracking-wider ml-1">Educational Qualification</label>
                  <div className="relative">
                    <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                    <input
                      name="qualification"
                      required
                      value={formData.qualification}
                      onChange={handleChange}
                      placeholder="E.g. Bachelor in CS"
                      className="w-full pl-11 pr-5 py-3.5 rounded-xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold text-text-dark uppercase tracking-wider ml-1">Permanent Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                    <input
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="City, District, Province"
                      className="w-full pl-11 pr-5 py-3.5 rounded-xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold text-text-dark uppercase tracking-wider ml-1">Statement of Purpose</label>
                  <div className="relative">
                    <FileText className="absolute left-4 top-4 w-4 h-4 text-text-muted" />
                    <textarea
                      name="sop"
                      required
                      value={formData.sop}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Why do you want to join this course? (Min 50 words)"
                      className="w-full pl-11 pr-5 py-3.5 rounded-xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Payment Section */}
            <div className="bg-white rounded-3xl border border-card-border p-8 shadow-xl shadow-primary/5 relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-600">
                  <QrCode className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-text-dark">Payment Details</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <div className="p-4 bg-light-bg rounded-2xl border border-card-border">
                    <div className="flex items-start gap-3 mb-4">
                      <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <p className="text-xs text-text-muted leading-relaxed uppercase tracking-wide font-bold">
                        Scan the QR code below using your mobile banking or eSewa app to pay the course fee.
                      </p>
                    </div>
                    <div className="relative aspect-square w-full max-w-[240px] mx-auto rounded-xl overflow-hidden shadow-lg border-4 border-white">
                      <Image
                        src="/images/qr-payment.jpeg"
                        alt="Payment QR Code"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="mt-4 text-center">
                      <p className="text-sm font-black text-text-dark">{course.price}</p>
                      <p className="text-[10px] text-text-muted uppercase font-bold">Course Admission Fee</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-text-dark uppercase tracking-wider ml-1 text-center block sm:text-left">Upload Payment Screenshot</label>
                    <div
                      className={`relative border-2 border-dashed rounded-2xl p-6 transition-all cursor-pointer group flex flex-col items-center justify-center text-center ${screenshotPreview ? 'border-primary/50 bg-primary/5' : 'border-card-border hover:border-primary/50 hover:bg-primary/5'}`}
                      onClick={() => document.getElementById('screenshot-upload')?.click()}
                    >
                      <input
                        id="screenshot-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />

                      {screenshotPreview ? (
                        <div className="w-full space-y-4 py-2">
                          <div className="relative w-32 h-32 mx-auto rounded-xl overflow-hidden border-2 border-white shadow-md">
                            <Image
                              src={screenshotPreview}
                              alt="Preview"
                              fill
                              className="object-cover"
                            />
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); setScreenshotPreview(null); setPaymentScreenshot(null); }}
                              className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full shadow-lg"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                          <p className="text-xs font-bold text-primary italic">Screenshot selected!</p>
                        </div>
                      ) : (
                        <>
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3 group-hover:scale-110 transition-transform">
                            <ImageIcon className="w-6 h-6" />
                          </div>
                          <p className="text-sm font-bold text-text-dark mb-1">Click to upload screenshot</p>
                          <p className="text-[10px] text-text-muted uppercase font-bold tracking-tight">PNG, JPG up to 5MB</p>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-xl p-4">
                    <p className="text-[10px] text-yellow-800 font-bold leading-relaxed uppercase">
                      Warning: Your enrollment will only be processed after our team verifies the payment. Fraudulent screenshots will lead to permanent blacklisting.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              disabled={submitting}
              className="w-full bg-primary hover:bg-primary-dark text-white font-black py-5 rounded-3xl transition-all hover:shadow-2xl hover:shadow-primary/30 flex items-center justify-center gap-2 group disabled:opacity-50 active:scale-[0.98] text-lg lg:text-xl"
            >
              {submitting ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                <>
                  Confirm & Complete Enrollment
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>

          {/* Sidebar Info */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white rounded-3xl p-8 border border-card-border shadow-xl shadow-primary/5 sticky top-28">
              <h3 className="text-2xl font-black text-text-dark mb-6 flex items-center gap-3 font-[var(--font-heading)]">
                <div className="w-1.5 h-8 bg-primary rounded-full" />
                Review Details
              </h3>

              <div className="space-y-6 mb-8">
                <div className="flex justify-between items-center pb-4 border-b border-card-border/50">
                  <span className="text-text-muted text-sm">Course Fee</span>
                  <span className="text-text-dark font-black text-xl">{course.price}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-card-border/50">
                  <span className="text-text-muted text-sm">Course Level</span>
                  <span className="text-text-dark font-bold">{course.level}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-card-border/50">
                  <span className="text-text-muted text-sm">Duration</span>
                  <span className="text-text-dark font-bold">{course.duration}</span>
                </div>
              </div>

              <div className="space-y-4 bg-light-bg rounded-2xl p-6 border border-card-border mb-8">
                <p className="text-xs text-text-muted uppercase font-black tracking-widest mb-4">You will receive:</p>
                {[
                  "Official Course Certification",
                  "Premium Study Materials",
                  "Dedicated Mentor Support",
                  "Access to Private Discord",
                  "Job Placement Assistance"
                ].map(item => (
                  <div key={item} className="flex items-start gap-2 text-sm text-text-muted font-medium">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-card-border/50">
                <div className="relative w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-bold shadow-lg overflow-hidden border border-card-border">
                  <Image src={course.instructorImage} alt={course.instructor} fill className="object-cover" />
                </div>
                <div>
                  <p className="text-[10px] text-text-muted font-bold uppercase tracking-wider">Lead Instructor</p>
                  <p className="text-sm font-bold text-text-dark">{course.instructor}</p>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-dark-section/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white rounded-[3rem] p-10 lg:p-14 max-w-2xl w-full text-center relative overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-green-500 to-primary" />
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-green-500/20">
                <CheckCircle2 className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-4xl font-black font-[var(--font-heading)] mb-4 text-text-dark">Application Received!</h2>
              <p className="text-text-muted mb-10 leading-relaxed text-lg lg:text-xl">
                Success! Your application for <strong>{course.title}</strong> has been submitted. Our team will verify your payment and contact you at your email and phone number within 24 hours.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <Link
                  href="/courses"
                  className="bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-primary/20 flex items-center justify-center"
                >
                  Explore More Courses
                </Link>
                <button
                  onClick={() => router.push("/")}
                  className="bg-light-bg hover:bg-white text-text-dark border-2 border-card-border font-bold py-4 rounded-2xl transition-all"
                >
                  Return to Home
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
