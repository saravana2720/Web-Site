import React, { useState } from "react";
import { 
  FaUser, 
  FaEnvelope, 
  FaRegFileAlt, 
  FaCommentDots,
  FaPhone,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
  FaCheckCircle,
  FaLinkedin,
  FaGithub,
  FaWhatsapp,
  FaInstagram
} from "react-icons/fa";
import { GiArtificialIntelligence } from "react-icons/gi";

export default function Contact() {
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    subject: "", 
    message: "" 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setForm({ name: "", email: "", subject: "", message: "" });
      setIsSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <FaEnvelope className="text-2xl" />,
      title: "Email",
      value: "hello@trimindtech.com",
      link: "mailto:hello@trimindtech.com",
      color: "from-cyan-500 to-blue-500"
    },
    {
      icon: <FaPhone className="text-2xl" />,
      title: "Phone",
      value: "+91 72004 13266",
      link: "tel:+917200413266",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <FaMapMarkerAlt className="text-2xl" />,
      title: "Location",
      value: "Bangalore, India",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <FaClock className="text-2xl" />,
      title: "Working Hours",
      value: "Mon - Fri: 9:00 AM - 6:00 PM IST",
      color: "from-purple-500 to-pink-500"
    }
  ];

  const socialLinks = [
    { 
      icon: <FaWhatsapp />, 
      label: "WhatsApp Group", 
      link: "https://chat.whatsapp.com/YOUR_GROUP_LINK_HERE", // ← ADD YOUR GROUP LINK HERE
      color: "hover:text-green-400",
      bgColor: "bg-green-500/10 border-green-500/20 hover:bg-green-500/20",
      description: "Join our community"
    },
    { 
      icon: <FaInstagram />, 
      label: "Instagram", 
      link: "https://instagram.com/trimindtech", // ← UPDATE WITH YOUR INSTAGRAM
      color: "hover:text-pink-400",
      bgColor: "bg-pink-500/10 border-pink-500/20 hover:bg-pink-500/20",
      description: "Follow our journey"
    },
    { 
      icon: <FaLinkedin />, 
      label: "LinkedIn", 
      link: "https://linkedin.com/company/trimindtech", 
      color: "hover:text-blue-400",
      bgColor: "bg-blue-500/10 border-blue-500/20 hover:bg-blue-500/20"
    },
    { 
      icon: <FaGithub />, 
      label: "GitHub", 
      link: "https://github.com/trimindtech", 
      color: "hover:text-gray-300",
      bgColor: "bg-gray-700/30 border-gray-600/30 hover:bg-gray-700/50"
    },
  ];

  // WhatsApp direct message link (replace with your number)
  const whatsappDirectLink = "https://wa.me/917200413266?text=Hi%20Trimind%20Tech,%20I'm%20interested%20in%20your%20services";

  return (
    <section className="py-24 bg-gradient-to-b from-gray-950 to-gray-900 text-white" id="contact">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 text-indigo-300 text-sm font-medium mb-6">
            Get In Touch
          </span>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Let's{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Build Together
            </span>
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 mx-auto mb-8 rounded-full"></div>
          
          <p className="text-xl max-w-3xl mx-auto text-gray-300">
            Have a project in mind? Let's discuss how we can turn your vision into reality
            with cutting-edge technology and innovative solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="relative">
            {/* Glow Effects */}
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl"></div>
            
            <div className="relative rounded-3xl bg-gradient-to-br from-gray-800/30 to-gray-900/30 border border-white/10 p-8 md:p-12 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center">
                  <GiArtificialIntelligence className="text-2xl" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Start Your Project</h3>
                  <p className="text-gray-400">Fill out the form below</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name & Email Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="relative group">
                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-cyan-400 transition-colors z-10" />
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-800/50 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 transition-all group-hover:border-cyan-400/30"
                      required
                    />
                  </div>

                  <div className="relative group">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-blue-400 transition-colors z-10" />
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-800/50 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all group-hover:border-blue-400/30"
                      required
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="relative group">
                  <FaRegFileAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-indigo-400 transition-colors z-10" />
                  <input
                    type="text"
                    name="subject"
                    placeholder="Project Type"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-800/50 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition-all group-hover:border-indigo-400/30"
                  />
                </div>

                {/* Message */}
                <div className="relative group">
                  <FaCommentDots className="absolute left-4 top-4 text-gray-400 group-hover:text-purple-400 transition-colors z-10" />
                  <textarea
                    name="message"
                    placeholder="Tell us about your project goals, timeline, and requirements..."
                    value={form.message}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-800/50 border border-white/10 text-white placeholder-gray-400 resize-none focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all group-hover:border-purple-400/30 min-h-[150px]"
                    rows={4}
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting || isSubmitted}
                  className={`w-full py-4 px-6 rounded-xl font-bold text-lg text-white
                    bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500
                    hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-[1.02]
                    active:scale-95 transition-all duration-300
                    disabled:opacity-50 disabled:cursor-not-allowed
                    flex items-center justify-center gap-3 relative overflow-hidden`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : isSubmitted ? (
                    <>
                      <FaCheckCircle className="text-xl animate-pulse" />
                      <span>Message Sent!</span>
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="group-hover:translate-x-1 transition-transform" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>

              {/* Alternative Contact Methods */}
              <div className="mt-8 pt-8 border-t border-white/10">
                <p className="text-gray-400 text-center mb-4">Or contact us directly via:</p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <a
                    href={whatsappDirectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-green-600/20 border border-green-500/30 text-green-300 hover:bg-green-600/30 hover:border-green-400/40 hover:scale-105 transition-all"
                  >
                    <FaWhatsapp className="text-xl" />
                    <span>WhatsApp Message</span>
                  </a>
                  <a
                    href="mailto:hello@trimindtech.com"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-300 hover:bg-blue-600/30 hover:border-blue-400/40 hover:scale-105 transition-all"
                  >
                    <FaEnvelope className="text-xl" />
                    <span>Email Directly</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information & Social */}
          <div className="space-y-8">
            {/* Contact Info Cards */}
            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.link}
                  target={info.link ? "_blank" : undefined}
                  rel={info.link ? "noopener noreferrer" : undefined}
                  className={`group p-6 rounded-2xl bg-gradient-to-br from-gray-800/30 to-gray-900/30 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl backdrop-blur-sm ${!info.link ? 'cursor-default' : ''}`}
                >
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r ${info.color} mb-4 group-hover:scale-110 transition-transform`}>
                    {info.icon}
                  </div>
                  <h4 className="font-bold text-lg mb-2">{info.title}</h4>
                  <p className="text-gray-300">{info.value}</p>
                </a>
              ))}
            </div>

            {/* WhatsApp Group Highlight Card */}
            <div className="rounded-2xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 p-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                  <FaWhatsapp className="text-3xl" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-xl mb-2">Join Our WhatsApp Community</h4>
                  <p className="text-gray-300 mb-4">
                    Connect with our team and other innovators. Get updates, tips, and engage in discussions.
                  </p>
                  <a
                    href="https://chat.whatsapp.com/YOUR_GROUP_LINK_HERE" // ← ADD YOUR GROUP LINK HERE
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 text-white font-medium hover:shadow-2xl hover:shadow-green-500/30 hover:scale-105 transition-all"
                  >
                    <FaWhatsapp className="text-xl" />
                    <span>Join WhatsApp Group</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="rounded-2xl bg-gradient-to-br from-gray-800/30 to-gray-900/30 border border-white/10 p-6">
              <h4 className="font-bold text-xl mb-6">Connect With Us</h4>
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center gap-3 px-5 py-4 rounded-xl ${social.bgColor} border border-white/10 hover:border-transparent ${social.color} hover:scale-105 transition-all duration-300`}
                    aria-label={social.label}
                  >
                    <div className="text-2xl">
                      {social.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{social.label}</div>
                      {social.description && (
                        <div className="text-xs text-gray-400">{social.description}</div>
                      )}
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* FAQ/Info */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                </div>
                <p className="text-gray-400">
                  All projects begin with a free consultation to understand your requirements
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                </div>
                <p className="text-gray-400">
                  We sign NDAs to protect your intellectual property and project details
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 rounded-full bg-green-400"></div>
                </div>
                <p className="text-gray-400">
                  Join our WhatsApp group for quick updates and community discussions
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-pink-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 rounded-full bg-pink-400"></div>
                </div>
                <p className="text-gray-400">
                  Follow us on Instagram for behind-the-scenes and project highlights
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}