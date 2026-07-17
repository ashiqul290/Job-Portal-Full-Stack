import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import API from "../utils/api";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      // API call to submit inquiry
      await API.post("/contacts", formData);
      setStatus({
        type: "success",
        message: "Your message has been sent successfully! We'll get back to you shortly.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error("Submit contact form failed", err);
      setStatus({
        type: "error",
        message: err.response?.data?.message || "Something went wrong. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fadeIn max-w-5xl mx-auto py-4">
      {/* Page Title */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-extrabold tracking-tight mb-3">Get in Touch</h1>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Have a question, feedback, or want to contribute? Reach out to our editorial team!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-stretch">
        {/* Left Col: Contact info */}
        <div className="md:col-span-5 bg-slate-50 dark:bg-slate-900 border border-border p-8 rounded-3xl flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold mb-6 tracking-tight">Contact Information</h2>
            <div className="flex flex-col gap-6">
              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-blue-50 dark:bg-blue-950/20 text-primary rounded-xl">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase">Email us</h4>
                  <p className="text-sm font-semibold mt-0.5">support@insightink.com</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-blue-50 dark:bg-blue-950/20 text-primary rounded-xl">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase">Call us</h4>
                  <p className="text-sm font-semibold mt-0.5">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-blue-50 dark:bg-blue-950/20 text-primary rounded-xl">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase">Office</h4>
                  <p className="text-sm font-semibold mt-0.5">123 Tech Square, San Francisco, CA</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6 mt-8 text-xs text-muted-foreground">
            Our support team typically responds to inquiries within 24 working hours.
          </div>
        </div>

        {/* Right Col: Contact Form */}
        <div className="md:col-span-7 bg-white dark:bg-slate-950 border border-border p-8 rounded-3xl">
          <h2 className="text-xl font-bold mb-6 tracking-tight">Send a Message</h2>

          {status.message && (
            <div
              className={`p-4 rounded-xl text-sm font-medium mb-6 ${
                status.type === "success"
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100"
                  : "bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400 border border-red-100"
              }`}
            >
              {status.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
              />
              <Input
                label="Email Address"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
              />
            </div>
            
            <Input
              label="Subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder="How can we help you?"
            />
            
            <Input
              label="Message"
              name="message"
              multiLine
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Your inquiry details..."
            />

            <Button type="submit" loading={loading} className="w-full sm:w-auto self-start mt-2">
              <Send size={14} className="mr-1.5" /> Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
