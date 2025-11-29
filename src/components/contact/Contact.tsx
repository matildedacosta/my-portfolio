'use client';

import { Mail, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission (this is a mock implementation)
    console.log('Form submitted:', formData);
    alert("Thank you for reaching out! I'll get back to you within 48 hours.");
    setFormData({ name: '', email: '', service: '', message: '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4 text-lg md:text-xl lg:text-2xl font-semibold">
            Let's Work Together
          </h2>
          <p className="text-gray-600">
            Have a project in mind? I'd love to hear about it. Send me a message and let's create
            something amazing!
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-gray-900 mb-6 font-medium">Get in Touch</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-linear-to-br from-dusty-rose-light to-dusty-rose rounded-xl text-deep-navy">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-gray-900 mb-1 font-medium">Email</div>
                    <a
                      href="mailto:sarah.chen@example.com"
                      className="text-gray-600 hover:text-dusty-rose transition-colors"
                    >
                      matildecosta.freelancing@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-linear-to-br from-dusty-rose-light to-dusty-rose rounded-xl text-deep-navy">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="text-gray-900 mb-1 font-medium">Location</div>
                    <div className="text-gray-600">Lisbon, PT</div>
                    <div className="text-gray-500">Open to remote work</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-linear-to-br from-dusty-rose-light to-dusty-rose rounded-xl text-deep-navy">
                    <Clock size={20} />
                  </div>
                  <div>
                    <div className="text-gray-900 mb-1 font-medium">Response Time</div>
                    <div className="text-gray-600">Within 48 hours</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-linear-to-br from-dusty-rose-light to-dusty-rose rounded-xl text-deep-navy">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <div className="text-gray-900 mb-1 font-medium">Availability</div>
                    <div className="text-gray-600">Currently accepting new projects</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-linear-to-br from-ivory to-dusty-rose-light rounded-2xl">
              <h3 className="text-gray-900 mb-3 font-medium">Quick Response Promise</h3>
              <p className="text-gray-600">
                I understand that time is valuable. You can expect a thoughtful response within 48
                hours, even if it's just to schedule a proper call.
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-linear-to-br from-ivory to-soft-gray p-8 rounded-3xl border border-dusty-rose">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-900 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d4a5a5] focus:border-transparent transition-all"
                      placeholder="Jane Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-gray-900 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d4a5a5] focus:border-transparent transition-all"
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-gray-900 mb-2">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-dusty-rose focus:border-transparent transition-all"
                  >
                    <option value="">Select a service</option>
                    <option value="react">React Development</option>
                    <option value="webflow">Webflow/Framer Site</option>
                    <option value="debugging">Frontend Debugging</option>
                    <option value="documentation">Documentation Services</option>
                    <option value="other">Other/Multiple Services</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-900 mb-2">
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-dusty-rose focus:border-transparent resize-none transition-all"
                    placeholder="Tell me about your project, timeline, and any specific requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full cursor-pointer px-6 py-4 bg-linear-to-r from-dusty-rose to-dusty-rose-dark text-white rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                >
                  <span>Send Message</span>
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
