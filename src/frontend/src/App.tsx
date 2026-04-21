import { useActor } from "@caffeineai/core-infrastructure";
import {
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  Cctv,
  CheckCircle2,
  Clock,
  Cpu,
  Laptop,
  MapPin,
  Monitor,
  Network,
  Phone,
  Printer,
  Sparkles,
  User,
  Wrench,
} from "lucide-react";
import { useState } from "react";
import { createActor } from "./backend";
import type { DiagnosisResult } from "./backend.d";

const CustomLogo = ({
  className = "w-10 h-10 md:w-12 md:h-12",
}: { className?: string }) => (
  <img
    src="IMG_20260421_093311.jpg"
    alt="KR Solutions Logo"
    className={`${className} object-contain rounded shadow-sm`}
    onError={(e) => {
      const target = e.target as HTMLImageElement;
      target.onerror = null;
      target.src = "https://via.placeholder.com/150/ffffff/1e40af?text=KR";
    }}
  />
);

const services = [
  {
    icon: <Monitor className="w-8 h-8" />,
    title: "Desktop",
    desc: "Sales, upgrades, and expert repair services for all desktop models.",
  },
  {
    icon: <Laptop className="w-8 h-8" />,
    title: "Laptop",
    desc: "Screen replacement, battery issues, software troubleshooting and sales.",
  },
  {
    icon: <Printer className="w-8 h-8" />,
    title: "Printer",
    desc: "Epson & other major brands servicing, ink replacement, and maintenance.",
  },
  {
    icon: <Cctv className="w-8 h-8" />,
    title: "CCTV Installations",
    desc: "Complete security camera setup, DVR configuration, and maintenance.",
  },
  {
    icon: <Network className="w-8 h-8" />,
    title: "Networking",
    desc: "LAN/WAN setup, router configuration, and network troubleshooting.",
  },
  {
    icon: <BatteryCharging className="w-8 h-8" />,
    title: "UPS",
    desc: "APC and other UPS sales, battery replacements, and power solutions.",
  },
];

export default function App() {
  const { actor } = useActor(createActor);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "Desktop Repair",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [aiInput, setAiInput] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<DiagnosisResult | null>(null);
  const [aiError, setAiError] = useState("");

  const handleAiDiagnosis = async () => {
    if (!aiInput.trim() || !actor) return;
    setIsAiLoading(true);
    setAiError("");
    setAiResult(null);
    try {
      const result = await actor.diagnoseProblem(aiInput.trim());
      setAiResult(result);
      setFormData((prev) => ({
        ...prev,
        service: result.category,
        message: `[AI Diagnosed: ${result.probable_cause}]\n\nOriginal symptom described: ${aiInput}`,
      }));
    } catch {
      setAiError(
        "Our AI assistant is currently busy. Please describe your issue directly in the booking form below.",
      );
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormData({
      name: "",
      phone: "",
      service: "Desktop Repair",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-body text-slate-800">
      {/* Top Bar */}
      <div className="bg-blue-800 text-white py-2 px-4 text-sm hidden md:block">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <User className="w-4 h-4 mr-2" /> Proprietor: Ramesh
            </span>
            <span className="flex items-center">
              <MapPin className="w-4 h-4 mr-2" /> Tirupati-517501
            </span>
          </div>
          <div className="flex items-center space-x-6">
            <a
              href="tel:8074479737"
              className="flex items-center hover:text-blue-200 transition-colors"
              data-ocid="topbar.phone1.link"
            >
              <Phone className="w-4 h-4 mr-2" /> 8074479737
            </a>
            <a
              href="tel:7097670791"
              className="flex items-center hover:text-blue-200 transition-colors"
              data-ocid="topbar.phone2.link"
            >
              <Phone className="w-4 h-4 mr-2" /> 7097670791
            </a>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-white shadow-subtle sticky top-0 z-50 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <CustomLogo />
            <div>
              <h1 className="text-xl md:text-2xl font-black text-blue-800 tracking-tight leading-none font-display">
                KR SOLUTIONS
              </h1>
              <p className="text-red-600 font-bold text-[10px] md:text-xs tracking-widest uppercase mt-0.5">
                Sales &amp; Services
              </p>
            </div>
          </div>

          {/* Mobile call button */}
          <a
            href="tel:8074479737"
            className="md:hidden bg-red-600 text-white p-2 rounded-full shadow-md flex items-center justify-center h-10 w-10 transition-smooth hover:bg-red-700"
            aria-label="Call us"
            data-ocid="nav.mobile_call.button"
          >
            <Phone className="w-5 h-5" />
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-semibold text-slate-600">
            <a
              href="#services"
              className="hover:text-blue-700 transition-colors"
              data-ocid="nav.services.link"
            >
              Services
            </a>
            <a
              href="#about"
              className="hover:text-blue-700 transition-colors"
              data-ocid="nav.about.link"
            >
              About
            </a>
            <a
              href="#contact"
              className="hover:text-blue-700 transition-colors"
              data-ocid="nav.contact.link"
            >
              Contact
            </a>
            <a
              href="#book"
              className="bg-blue-700 text-white px-5 py-2.5 rounded-full hover:bg-blue-800 transition-smooth shadow hover:shadow-md"
              data-ocid="nav.book_service.button"
            >
              Book Service
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-blue-100 py-16 md:py-24 overflow-hidden">
        <div
          className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231e3a8a' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center relative z-10">
          {/* Left */}
          <div className="md:w-1/2 md:pr-10 text-center md:text-left mb-10 md:mb-0">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold mb-6 border border-blue-200">
              <CheckCircle2 className="w-4 h-4" />
              <span>Trusted IT Solutions in Tirupati</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight mb-6 font-display">
              Your One-Stop <br className="hidden md:block" />
              <span className="text-blue-700">IT Sales &amp; Repair</span>{" "}
              <br className="hidden md:block" />
              Destination
            </h2>
            <p className="text-lg text-slate-600 mb-8 max-w-lg mx-auto md:mx-0">
              Expert repairs, quality sales, and professional installations for
              desktops, laptops, printers, CCTV, networking, and UPS systems.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <a
                href="#book"
                className="w-full sm:w-auto bg-red-600 text-white font-bold px-8 py-3 rounded-lg shadow-lg hover:bg-red-700 transition-smooth flex items-center justify-center"
                data-ocid="hero.request_service.button"
              >
                Request Service <ArrowRight className="w-5 h-5 ml-2" />
              </a>
              <a
                href="tel:8074479737"
                className="w-full sm:w-auto bg-white text-blue-800 font-bold px-8 py-3 rounded-lg shadow border border-blue-100 hover:bg-blue-50 transition-smooth flex items-center justify-center"
                data-ocid="hero.call_now.button"
              >
                <Phone className="w-5 h-5 mr-2" /> Call Now
              </a>
            </div>
          </div>

          {/* Right: icon cards */}
          <div className="md:w-1/2 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="bg-white p-6 rounded-2xl shadow-elevated flex flex-col items-center justify-center text-center transform translate-y-8">
                <div className="bg-blue-100 p-4 rounded-full text-blue-700 mb-4">
                  <Monitor className="w-10 h-10" />
                </div>
                <h3 className="font-bold text-lg font-display">
                  Desktop &amp; Laptops
                </h3>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-elevated flex flex-col items-center justify-center text-center">
                <div className="bg-red-100 p-4 rounded-full text-red-600 mb-4">
                  <Cctv className="w-10 h-10" />
                </div>
                <h3 className="font-bold text-lg font-display">CCTV Systems</h3>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-white p-6 rounded-2xl shadow-elevated flex flex-col items-center justify-center text-center">
                <div className="bg-orange-100 p-4 rounded-full text-orange-600 mb-4">
                  <Printer className="w-10 h-10" />
                </div>
                <h3 className="font-bold text-lg font-display">
                  Epson Printers
                </h3>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-elevated flex flex-col items-center justify-center text-center transform -translate-y-8 mt-8">
                <div className="bg-green-100 p-4 rounded-full text-green-600 mb-4">
                  <Network className="w-10 h-10" />
                </div>
                <h3 className="font-bold text-lg font-display">Networking</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-display">
              Our Core Services
            </h2>
            <div className="w-24 h-1 bg-red-600 mx-auto rounded-full mb-6" />
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              We provide comprehensive sales and maintenance services for a wide
              range of IT hardware and security systems.
            </p>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            data-ocid="services.list"
          >
            {services.map((service, index) => (
              <div
                key={service.title}
                className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-blue-300 hover:shadow-elevated transition-smooth group cursor-pointer"
                data-ocid={`services.item.${index + 1}`}
              >
                <div className="w-16 h-16 bg-white rounded-xl shadow-subtle flex items-center justify-center text-blue-700 mb-6 group-hover:scale-110 group-hover:bg-blue-700 group-hover:text-white transition-smooth">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 font-display">
                  {service.title}
                </h3>
                <p className="text-slate-600 mb-6 line-clamp-3">
                  {service.desc}
                </p>
                <span className="text-blue-700 font-semibold flex items-center text-sm group-hover:translate-x-2 transition-smooth">
                  Learn more <ArrowRight className="w-4 h-4 ml-1" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Book Section */}
      <section id="book" className="py-20 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 flex flex-col lg:flex-row gap-16 items-start">
          {/* Left column */}
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-black mb-6 font-display">
              Need a Quick Fix or New Setup?
            </h2>
            <p className="text-slate-400 mb-8 text-lg">
              Whether your laptop crashed, you need a new printer, or you want
              to secure your premises with CCTV, KR Solutions is ready to help.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-800 p-3 rounded-lg mr-4 mt-1 flex-shrink-0">
                  <Wrench className="w-6 h-6 text-blue-300" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1 font-display">
                    Expert Technicians
                  </h4>
                  <p className="text-slate-400">
                    Professional diagnosis and swift resolutions for hardware
                    and software issues.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-red-900 p-3 rounded-lg mr-4 mt-1 flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-red-300" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1 font-display">
                    Quality Sales
                  </h4>
                  <p className="text-slate-400">
                    Authorized seller of top brands including Epson, APC, and
                    major PC manufacturers.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-green-900 p-3 rounded-lg mr-4 mt-1 flex-shrink-0">
                  <Clock className="w-6 h-6 text-green-300" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1 font-display">
                    Timely Service
                  </h4>
                  <p className="text-slate-400">
                    We value your time. Expect prompt installations and quick
                    turnaround on repairs.
                  </p>
                </div>
              </div>
            </div>

            {/* AI Diagnosis Card */}
            <div className="mt-10 bg-slate-800 rounded-2xl p-6 border border-blue-500/30 shadow-elevated relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-blue-600 text-xs font-bold px-3 py-1 rounded-bl-lg flex items-center shadow-md">
                <Sparkles className="w-3 h-3 mr-1" /> AI Powered
              </div>
              <h3 className="text-xl font-bold mb-2 flex items-center text-blue-300 font-display">
                <Cpu className="w-5 h-5 mr-2" /> Smart IT Diagnosis
              </h3>
              <p className="text-sm text-slate-400 mb-4">
                Not sure what's wrong? Describe the symptom, and our AI will
                diagnose the issue and auto-fill your booking request.
              </p>

              <div className="flex flex-col space-y-3">
                <textarea
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder="E.g., My laptop makes a clicking noise and won't boot up..."
                  className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-smooth resize-none text-sm placeholder-slate-500"
                  rows={3}
                  data-ocid="ai.symptom.textarea"
                />
                <button
                  type="button"
                  onClick={handleAiDiagnosis}
                  disabled={isAiLoading || !aiInput.trim()}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 px-4 rounded-lg transition-smooth flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed text-sm shadow-lg"
                  data-ocid="ai.diagnose.button"
                >
                  {isAiLoading ? (
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-2 animate-spin" /> Analyzing
                      System...
                    </span>
                  ) : (
                    <span className="flex items-center">
                      <Sparkles className="w-4 h-4 mr-2" /> Diagnose Issue ✨
                    </span>
                  )}
                </button>
              </div>

              {isAiLoading && (
                <div className="mt-3" data-ocid="ai.loading_state">
                  <div className="h-1.5 rounded-full bg-slate-700 overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full animate-pulse w-3/4" />
                  </div>
                </div>
              )}

              {aiError && (
                <div
                  className="mt-4 p-3 bg-red-900/50 border border-red-500/50 text-red-200 rounded-lg text-sm flex items-start"
                  data-ocid="ai.error_state"
                >
                  <AlertTriangle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                  {aiError}
                </div>
              )}

              {aiResult && (
                <div
                  className="mt-4 p-4 bg-blue-900/30 border border-blue-500/30 rounded-lg"
                  data-ocid="ai.success_state"
                >
                  <h4 className="font-bold text-blue-300 mb-3 text-sm flex items-center border-b border-blue-800/50 pb-2">
                    <CheckCircle2 className="w-4 h-4 mr-2 text-green-400" />{" "}
                    Diagnosis Complete
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="block font-semibold text-slate-300 text-xs uppercase tracking-wider mb-1">
                        Probable Cause
                      </span>
                      <span className="text-slate-300">
                        {aiResult.probable_cause}
                      </span>
                    </div>
                    <div>
                      <span className="block font-semibold text-slate-300 text-xs uppercase tracking-wider mb-1">
                        Immediate Advice
                      </span>
                      <span className="text-slate-300">
                        {aiResult.immediate_advice}
                      </span>
                    </div>
                    <div>
                      <span className="block font-semibold text-slate-300 text-xs uppercase tracking-wider mb-1">
                        Category
                      </span>
                      <span className="inline-block bg-slate-700 px-2 py-1 rounded text-blue-300 text-xs font-semibold">
                        {aiResult.category}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-blue-800/50 text-xs text-green-400 font-semibold flex items-center">
                    <Sparkles className="w-3 h-3 mr-1" /> Booking form has been
                    auto-filled with these details!
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Booking Form */}
          <div className="lg:w-1/2 w-full" id="contact">
            <div className="bg-white rounded-2xl p-8 shadow-elevated text-slate-800">
              <h3 className="text-2xl font-bold mb-6 text-center font-display">
                Request a Service Callback
              </h3>

              {isSubmitted ? (
                <div
                  className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-lg text-center"
                  data-ocid="booking.success_state"
                >
                  <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h4 className="text-lg font-bold mb-2">Request Received!</h4>
                  <p>
                    Thank you for contacting KR Solutions. Ramesh or our team
                    will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  data-ocid="booking.form"
                >
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-semibold text-slate-600 mb-1"
                    >
                      Your Name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-smooth"
                      placeholder="John Doe"
                      data-ocid="booking.name.input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-semibold text-slate-600 mb-1"
                    >
                      Phone Number
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-smooth"
                      placeholder="e.g. 9876543210"
                      data-ocid="booking.phone.input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-sm font-semibold text-slate-600 mb-1"
                    >
                      Service Needed
                    </label>
                    <select
                      id="booking-service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-smooth bg-white"
                      data-ocid="booking.service.select"
                    >
                      <option value="Desktop Repair">
                        Desktop Repair / Sales
                      </option>
                      <option value="Laptop Repair">
                        Laptop Repair / Sales
                      </option>
                      <option value="Printer Service">Printer Service</option>
                      <option value="CCTV Installation">
                        CCTV Installation
                      </option>
                      <option value="Networking">Networking</option>
                      <option value="UPS / Battery">
                        UPS / Battery Solutions
                      </option>
                      <option value="Other">Other Inquiry</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-sm font-semibold text-slate-600 mb-1"
                    >
                      Brief Description
                    </label>
                    <textarea
                      id="booking-message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-smooth resize-none"
                      placeholder="Tell us what you need help with..."
                      data-ocid="booking.message.textarea"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-blue-700 text-white font-bold py-4 rounded-lg hover:bg-blue-800 transition-smooth shadow-elevated flex items-center justify-center"
                    data-ocid="booking.submit_button"
                  >
                    Submit Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800"
        id="about"
      >
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-white rounded-lg p-1">
                <CustomLogo className="w-10 h-10" />
              </div>
              <h2 className="text-xl md:text-2xl font-black text-white tracking-tight font-display">
                KR SOLUTIONS
              </h2>
            </div>
            <p className="mb-4 text-sm leading-relaxed">
              Your trusted partner for all IT hardware, networking, and security
              solutions in Tirupati.
            </p>
            <div className="flex items-center space-x-2 text-white">
              <User className="w-4 h-4 text-blue-500" />
              <span className="font-semibold text-sm">Proprietor: Ramesh</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 font-display">
              Contact Us
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                <span>
                  Shop No:50, Sridevi Complex,
                  <br />
                  Tilak Road, Tirupati-517501
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                <a
                  href="tel:8074479737"
                  className="hover:text-white transition-colors"
                  data-ocid="footer.phone1.link"
                >
                  8074479737
                </a>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                <a
                  href="tel:7097670791"
                  className="hover:text-white transition-colors"
                  data-ocid="footer.phone2.link"
                >
                  7097670791
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 font-display">
              Business Hours
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span>Monday - Saturday</span>
                <span className="text-white">9:00 AM - 9:00 PM</span>
              </li>
              <li className="flex justify-between pt-2">
                <span>Sunday</span>
                <span className="text-white">Closed</span>
              </li>
            </ul>
            <div className="mt-8">
              <a
                href="https://maps.google.com/?q=Sridevi+Complex,Tilak+Road,Tirupati"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm text-blue-400 hover:text-blue-300 transition-colors"
                data-ocid="footer.maps.link"
              >
                <MapPin className="w-4 h-4 mr-1" /> View on Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-sm flex flex-col md:flex-row justify-between items-center">
          <p>
            &copy; {new Date().getFullYear()} KR Solutions. All rights reserved.
          </p>
          <p className="mt-2 md:mt-0 text-slate-500">
            Designed &amp; Developed by Naveen
          </p>
        </div>
      </footer>
    </div>
  );
}
