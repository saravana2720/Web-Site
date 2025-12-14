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
  FaInstagram,
  FaComments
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
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    setTimeout(() => {
      setForm({ name: "", email: "", subject: "", message: "" });
      setIsSubmitted(false);
    }, 3000);
  };

  const WHATSAPP_GROUP_LINK = "https://chat.whatsapp.com/LixBkECbUQ48vHmT2YUu6f?mode=hqrt1";
  const WHATSAPP_DIRECT_LINK = "https://wa.me/917200413266";
  
  const WHATSAPP_MESSAGE = "Hi%20Trimind%20Tech%2C%20I'm%20interested%20in%20your%20services";
  const WHATSAPP_DIRECT_CHAT = `${WHATSAPP_DIRECT_LINK}?text=${WHATSAPP_MESSAGE}`;

  const contactInfo = [
    {
      icon: <FaEnvelope className="text-xl" />,
      title: "Email",
      value: "hello@trimindtech.com",
      link: "mailto:hello@trimindtech.com",
      color: "from-cyan-500 to-blue-500"
    },
    {
      icon: <FaPhone className="text-xl" />,
      title: "Phone",
      value: "+91 72004 13266",
      link: "tel:+917200413266",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <FaMapMarkerAlt className="text-xl" />,
      title: "Location",
      value: "Bangalore, India",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <FaClock className="text-xl" />,
      title: "Working Hours",
      value: "Mon - Fri: 9AM - 6PM",
      color: "from-purple-500 to-pink-500"
    }
  ];

  const socialLinks = [
    { 
      icon: <FaLinkedin />, 
      label: "LinkedIn", 
      link: "https://linkedin.com/company/trimindtech", 
      bgColor: "bg-blue-600/10 border-blue-600/20 hover:bg-blue-600/20",
      description: "Follow our company page"
    },
    { 
      icon: <FaGithub />, 
      label: "GitHub", 
      link: "https://github.com/trimindtech", 
      bgColor: "bg-gray-800/10 border-gray-700/20 hover:bg-gray-800/20",
      description: "Check our projects"
    },
    { 
      icon: <FaInstagram />, 
      label: "Instagram", 
      link: "https://instagram.com/trimindtech", 
      bgColor: "bg-gradient-to-r from-pink-500/10 to-purple-500/10 border-pink-500/20 hover:from-pink-500/20 hover:to-purple-500/20",
      description: "Follow our updates"
    },
  ];

  return (
    <section id="contact" className="py-16 md:py-20 bg-gradient-to-b from-gray-950 to-gray-900 text-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Build Together
            </span>
          </h2>
          
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 mx-auto mb-6 rounded-full"></div>
          
          <p className="text-base md:text-lg max-w-2xl mx-auto text-gray-300">
            Have a project in mind? Let's discuss how we can turn your vision into reality.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-10">
          <div>
            <div className="rounded-2xl bg-gradient-to-br from-gray-800/30 to-gray-900/30 border border-white/10 p-6 md:p-8 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center">
                  <GiArtificialIntelligence className="text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Start Your Project</h3>
                  <p className="text-gray-400 text-sm">Fill out the form below</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="relative">
                    <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-800/50 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500/50 text-sm"
                      required
                    />
                  </div>

                  <div className="relative">
                    <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-800/50 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500/50 text-sm"
                      required
                    />
                  </div>
                </div>

                <div className="relative">
                  <FaRegFileAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input
                    type="text"
                    name="subject"
                    placeholder="Project Type"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-800/50 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500/50 text-sm"
                  />
                </div>

                <div className="relative">
                  <FaCommentDots className="absolute left-3 top-3 text-gray-400 text-sm" />
                  <textarea
                    name="message"
                    placeholder="Tell us about your project..."
                    value={form.message}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-800/50 border border-white/10 text-white placeholder-gray-400 resize-none focus:outline-none focus:border-purple-500/50 min-h-[120px] text-sm"
                    rows={3}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || isSubmitted}
                  className="w-full py-3 px-4 rounded-lg font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 hover:shadow-xl hover:shadow-cyan-500/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm md:text-base"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : isSubmitted ? (
                    <>
                      <FaCheckCircle className="text-lg animate-pulse" />
                      <span>Message Sent!</span>
                    </>
                  ) : (
                    <>
                      <FaPaperPlane />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>

              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-gray-400 text-sm mb-3 text-center">Quick WhatsApp Contact:</p>
                <div className="flex justify-center">
                  <a
                    href={WHATSAPP_DIRECT_CHAT}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:shadow-lg hover:shadow-green-500/30 transition-all text-sm font-medium w-full max-w-xs"
                  >
                    <FaComments />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <div 
                  key={index}
                  className="p-4 rounded-xl bg-gradient-to-br from-gray-800/30 to-gray-900/30 border border-white/10"
                >
                  <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-r ${info.color} mb-3`}>
                    {info.icon}
                  </div>
                  <h4 className="font-semibold text-sm mb-1 text-gray-300">{info.title}</h4>
                  {info.link ? (
                    <a 
                      href={info.link} 
                      className="text-gray-300 text-xs hover:text-cyan-300 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-gray-300 text-xs">{info.value}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="p-5 rounded-xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                  <FaComments className="text-xl" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-base mb-2">Join Our WhatsApp Community</h4>
                  <p className="text-gray-300 text-sm mb-4">
                    Join our community group for discussions, updates, and networking with other members.
                  </p>
                  <div className="mb-4 p-3 bg-blue-900/20 rounded-lg border border-blue-500/30">
                    <p className="text-xs text-blue-300">
                      <span className="font-medium">Note:</span> WhatsApp groups don't support pre-filled messages. 
                      Once you join, please introduce yourself!
                    </p>
                  </div>
                  <a
                    href={WHATSAPP_GROUP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all w-full"
                  >
                    <FaComments />
                    <span>Join Community Group</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-gradient-to-br from-gray-800/30 to-gray-900/30 border border-white/10">
              <h4 className="font-bold text-base mb-4">Connect With Us</h4>
              <div className="grid grid-cols-3 gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex flex-col items-center justify-center p-3 rounded-lg ${social.bgColor} border border-white/10 hover:scale-105 transition-all duration-300 text-center`}
                    aria-label={social.label}
                  >
                    <div className="text-xl mb-2">
                      {social.icon}
                    </div>
                    <div>
                      <div className="font-medium text-xs">{social.label}</div>
                      {social.description && (
                        <div className="text-xs text-gray-400 mt-1">{social.description}</div>
                      )}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}