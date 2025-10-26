import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { WalletConnect } from './components/WalletConnect';
import { motion } from 'framer-motion';
import {
  Shield,
  CheckCircle,
  Globe,
  Lock,
  Zap,
  Users,
  FileCheck,
  Sparkles,
  ArrowRight,
  Menu,
  X,
} from 'lucide-react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg">
                <Shield className="h-7 w-7 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold text-gray-900">Proof</span>
                <div className="text-xs text-gray-500 -mt-1">Decentralized Credentials</div>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <Link to="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Dashboard
              </Link>
              <Link to="/verify" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Verify
              </Link>
              <a href="#how-it-works" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                How It Works
              </a>
              <WalletConnect />
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6 text-gray-900" />
              ) : (
                <Menu className="h-6 w-6 text-gray-900" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden py-4 border-t border-gray-200"
            >
              <div className="flex flex-col gap-4">
                <Link to="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium py-2">
                  Dashboard
                </Link>
                <Link to="/verify" className="text-gray-700 hover:text-blue-600 font-medium py-2">
                  Verify
                </Link>
                <a href="#how-it-works" className="text-gray-700 hover:text-blue-600 font-medium py-2">
                  How It Works
                </a>
                <WalletConnect />
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-4 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 border border-blue-200 mb-6">
                <Sparkles className="h-4 w-4 text-blue-600" />
                <span className="text-blue-700 text-sm font-semibold">Powered by Blockchain</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Your credentials,
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  forever verified
                </span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Proof is the decentralized platform for storing, verifying, and sharing professional credentials.
                Built on blockchain, secured by cryptography, owned by you.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="text-lg h-16 px-8 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  Get Started
                  <ArrowRight className="inline ml-2 h-5 w-5" />
                </button>
                <button className="text-lg h-16 px-8 rounded-xl border-2 border-gray-300 hover:border-blue-600 hover:bg-blue-50 hover:text-blue-700 font-semibold transition-all">
                  Learn More
                </button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl font-bold text-blue-600 mb-1">100%</div>
                  <div className="text-sm text-gray-600">Verifiable</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-indigo-600 mb-1">0</div>
                  <div className="text-sm text-gray-600">Fake Credentials</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-600 mb-1">∞</div>
                  <div className="text-sm text-gray-600">Lifetime Access</div>
                </div>
              </div>
            </motion.div>

            {/* Right: Visual */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-12 shadow-2xl">
                {/* Credential Card Visualization */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white rounded-2xl p-8 shadow-xl"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <FileCheck className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 text-lg">Master's Degree</div>
                      <div className="text-sm text-gray-500">Computer Science</div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Issued by:</span>
                      <span className="font-semibold text-gray-900">MIT</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-semibold text-gray-900">June 2023</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Status:</span>
                      <span className="flex items-center gap-1 font-semibold text-green-600">
                        <CheckCircle className="h-4 w-4" />
                        Verified
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <div className="text-xs text-gray-500 mb-2">Blockchain Hash:</div>
                    <div className="font-mono text-xs text-gray-700 bg-gray-50 p-2 rounded break-all">
                      0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
                    </div>
                  </div>
                </motion.div>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-300 rounded-full opacity-50 blur-2xl"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-300 rounded-full opacity-50 blur-2xl"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              The Credential Crisis
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Traditional credential systems are broken, vulnerable, and exclude millions of people worldwide
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Lock,
                title: "Lost & Destroyed",
                description: "280M migrants globally lose access to their credentials due to conflict, disaster, or displacement. Paper documents are fragile and easily destroyed.",
                color: "from-red-500 to-rose-500",
                bgColor: "bg-red-50",
              },
              {
                icon: Users,
                title: "Fake Credentials",
                description: "Credential fraud is a $200B+ problem. Employers and universities struggle to verify authenticity, leading to hiring mistakes and safety risks.",
                color: "from-orange-500 to-red-500",
                bgColor: "bg-orange-50",
              },
              {
                icon: Globe,
                title: "No Portability",
                description: "Credentials don't cross borders. Moving to a new country often means starting from scratch, wasting years of education and experience.",
                color: "from-amber-500 to-orange-500",
                bgColor: "bg-amber-50",
              },
            ].map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`${problem.bgColor} rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all`}
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${problem.color} flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                  <problem.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{problem.title}</h3>
                <p className="text-gray-600 text-center leading-relaxed">{problem.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="py-24 px-4 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Blockchain-Powered Verification
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Proof uses decentralized technology to create unforgeable, portable, and永久 verifiable credentials
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Shield,
                title: "Unforgeable",
                description: "Credentials are stored as NFTs on blockchain. Cryptographically secured and impossible to fake.",
                color: "from-blue-500 to-blue-600",
              },
              {
                icon: Globe,
                title: "Portable",
                description: "Your credentials go wherever you go. Access them from anywhere in the world, anytime.",
                color: "from-indigo-500 to-indigo-600",
              },
              {
                icon: Zap,
                title: "Instant Verification",
                description: "Employers and institutions can verify credentials in seconds, not weeks. No middlemen required.",
                color: "from-purple-500 to-purple-600",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all"
              >
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                  <feature.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{feature.title}</h3>
                <p className="text-gray-600 text-center leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              How Proof Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Three simple steps to永久 secure your professional credentials
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: "1",
                title: "Upload Credential",
                description: "Upload your diploma, certificate, or work verification. We support PDFs and images.",
                icon: FileCheck,
              },
              {
                step: "2",
                title: "Mint NFT",
                description: "Your credential is hashed and stored on IPFS, then minted as an NFT on Polygon blockchain.",
                icon: Sparkles,
              },
              {
                step: "3",
                title: "Share & Verify",
                description: "Share your credential ID with employers or institutions. They can verify it instantly on-chain.",
                icon: CheckCircle,
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <step.icon className="h-10 w-10 text-white" />
                  </div>
                  <div className="text-5xl font-bold text-gray-200 mb-4">0{step.step}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>

                {/* Connection Arrow (except last) */}
                {index < 2 && (
                  <div className="hidden md:block absolute top-10 left-full w-12 h-0.5 bg-gradient-to-r from-blue-300 to-purple-300"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600">
        <div className="max-w-5xl mx-auto text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Ready to secure your credentials?
            </h2>
            <p className="text-xl mb-10 text-blue-100 max-w-2xl mx-auto">
              Join thousands of professionals who trust Proof to protect and verify their credentials on the blockchain
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/dashboard')}
                className="text-lg h-16 px-10 rounded-xl bg-white text-blue-600 hover:bg-gray-100 font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                Get Started Free
                <ArrowRight className="inline ml-2 h-5 w-5" />
              </button>
              <button className="text-lg h-16 px-10 rounded-xl border-2 border-white text-white hover:bg-white/10 font-semibold transition-all">
                View Demo
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 pt-8 border-t border-white/20">
              <div className="flex flex-wrap justify-center gap-8 text-blue-100">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  <span>Blockchain Secured</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="h-5 w-5" />
                  <span>Encrypted Storage</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  <span>Instantly Verifiable</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
                  <Shield className="h-7 w-7 text-white" />
                </div>
                <div>
                  <span className="text-2xl font-bold">Proof</span>
                  <div className="text-sm text-gray-400">Decentralized Credentials</div>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed max-w-md">
                The blockchain-powered platform for storing, verifying, and sharing professional credentials.
                Secure, portable, and永久 verifiable.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-lg">Product</h3>
              <ul className="space-y-3 text-gray-400">
                <li className="hover:text-white transition-colors cursor-pointer">Features</li>
                <li className="hover:text-white transition-colors cursor-pointer">Pricing</li>
                <li className="hover:text-white transition-colors cursor-pointer">Security</li>
                <li className="hover:text-white transition-colors cursor-pointer">Roadmap</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-lg">Company</h3>
              <ul className="space-y-3 text-gray-400">
                <li className="hover:text-white transition-colors cursor-pointer">About</li>
                <li className="hover:text-white transition-colors cursor-pointer">Blog</li>
                <li className="hover:text-white transition-colors cursor-pointer">Careers</li>
                <li className="hover:text-white transition-colors cursor-pointer">Contact</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 Proof by LexFlares S.A. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

