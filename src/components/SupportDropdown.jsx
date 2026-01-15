import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function SupportDropdown({ open }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="absolute left-0 top-full w-full bg-white border-t border-gray-200 shadow-2xl z-50"
        >
          <div className="mx-auto max-w-6xl px-6 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Left Column: My Account */}
              <div>
                <motion.h3 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-xl font-semibold text-gray-900 mb-6 pb-4 border-b border-gray-200"
                >
                  My account
                </motion.h3>
                
                <div className="space-y-6">
                  {[
                    { icon: "📄", title: "Dashboard", desc: "View your policy dashboard and documents" },
                    { icon: "📋", title: "Policies", desc: "Sign in to view all your policies" },
                    { icon: "🔍", title: "Get help", desc: "Find answers and support" },
                    { icon: "🗑️", title: "Manage communication preferences", desc: "Update your notification settings" },
                    { icon: "📝", title: "Verify your advisor", desc: "Check advisor credentials and details" }
                  ].map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + index * 0.05 }}
                      className="flex items-start space-x-4 group cursor-pointer"
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                        <span className="text-blue-600">{item.icon}</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right Column: Contact Us */}
              <div>
                <motion.h3 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-xl font-semibold text-gray-900 mb-6 pb-4 border-b border-gray-200"
                >
                  Contact us
                </motion.h3>
                
                <div className="space-y-6 mb-8">
                  {[
                    { icon: "📱", title: "Chat with us", desc: "Real-time chat support available 24/7", action: "Start chat →" },
                    { icon: "📱", title: "Connect on Whatsapp", desc: "Message us on WhatsApp for quick help", action: "Open WhatsApp →" },
                    { icon: "📞", title: "Request a callback", desc: "We'll call you back at your convenience", action: "Schedule callback →" }
                  ].map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + index * 0.05 }}
                      className="flex items-start space-x-4 group cursor-pointer"
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center group-hover:bg-green-100 transition-colors">
                        <span className="text-green-600">{item.icon}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 group-hover:text-green-600 transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                        <button className="mt-2 text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors">
                          {item.action}
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Contact Information */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-gray-50 rounded-xl p-6 border border-gray-200"
                >
                  <h4 className="font-semibold text-gray-900 mb-4">Contact Information</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center text-gray-700">
                      <span className="mr-3">📞</span>
                      <span>1800-123-456</span>
                    </li>
                    <li className="flex items-center text-gray-700">
                      <span className="mr-3">✉️</span>
                      <span>support@insuretrust.com</span>
                    </li>
                    <li className="text-xs text-gray-500 mt-4">
                      Available 24×7
                    </li>
                  </ul>
                </motion.div>
              </div>

            </div>

            {/* Bottom Links - Keeping your original structure */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 pt-6 border-t border-gray-200"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
                <div>
                  <h4 className="mb-3 font-semibold text-gray-900">Customer Support</h4>
                  <ul className="space-y-2">
                    <li><Link to="#" className="text-gray-600 hover:text-blue-600 transition-colors">Help Center</Link></li>
                    <li><Link to="#" className="text-gray-600 hover:text-blue-600 transition-colors">Raise a Ticket</Link></li>
                    <li><Link to="#" className="text-gray-600 hover:text-blue-600 transition-colors">Live Chat</Link></li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-gray-900">Policy Services</h4>
                  <ul className="space-y-2">
                    <li><Link to="#" className="text-gray-600 hover:text-blue-600 transition-colors">Track Policy</Link></li>
                    <li><Link to="#" className="text-gray-600 hover:text-blue-600 transition-colors">Download Policy</Link></li>
                    <li><Link to="#" className="text-gray-600 hover:text-blue-600 transition-colors">Renew Policy</Link></li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-gray-900">Claims</h4>
                  <ul className="space-y-2">
                    <li><Link to="#" className="text-gray-600 hover:text-blue-600 transition-colors">File a Claim</Link></li>
                    <li><Link to="#" className="text-gray-600 hover:text-blue-600 transition-colors">Claim Status</Link></li>
                    <li><Link to="#" className="text-gray-600 hover:text-blue-600 transition-colors">Cashless Network</Link></li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-gray-900">Quick Links</h4>
                  <ul className="space-y-2">
                    <li><Link to="#" className="text-gray-600 hover:text-blue-600 transition-colors">FAQ</Link></li>
                    <li><Link to="#" className="text-gray-600 hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
                    <li><Link to="#" className="text-gray-600 hover:text-blue-600 transition-colors">Terms of Service</Link></li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SupportDropdown;