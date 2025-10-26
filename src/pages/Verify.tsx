import { useState } from 'react';
import { Shield, Search, CheckCircle, X, FileCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Verify() {
  const [tokenId, setTokenId] = useState('');
  const [searching, setSearching] = useState(false);
  const [credential, setCredential] = useState<any | null>(null);
  const [notFound, setNotFound] = useState(false);

  const handleVerify = async () => {
    if (!tokenId.trim()) return;

    setSearching(true);
    setNotFound(false);
    setCredential(null);

    // Simulate blockchain lookup
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock: 50% chance of finding credential
    if (Math.random() > 0.3) {
      setCredential({
        tokenId: tokenId,
        title: "Master's Degree in Computer Science",
        issuer: "MIT",
        issueDate: "2023-06-15",
        ipfsHash: "QmX7Zd9K3vP2nR8mT4wY6sL1qH5jC9fN8bV3xA2eW7pK4m",
        owner: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
        verified: true,
      });
    } else {
      setNotFound(true);
    }

    setSearching(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
              <Shield className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Verify Credential
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Enter a Token ID to verify the authenticity of a credential on the blockchain
          </p>
        </div>

        {/* Search Box */}
        <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 mb-8">
          <div className="flex gap-4">
            <input
              type="text"
              value={tokenId}
              onChange={(e) => setTokenId(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleVerify()}
              placeholder="Enter Token ID (e.g., 12345)"
              className="flex-1 px-6 py-4 rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-lg"
            />
            <button
              onClick={handleVerify}
              disabled={!tokenId.trim() || searching}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Search className="h-5 w-5" />
              <span>{searching ? 'Verifying...' : 'Verify'}</span>
            </button>
          </div>
        </div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {credential && (
            <motion.div
              key="found"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border-2 border-green-200 p-8"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">Credential Verified!</h3>
                  <p className="text-green-700">
                    This credential is authentic and stored on the blockchain
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                    <FileCheck className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-lg">{credential.title}</div>
                    <div className="text-sm text-gray-500">Token ID: #{credential.tokenId}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Issued By</div>
                    <div className="font-semibold text-gray-900">{credential.issuer}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Issue Date</div>
                    <div className="font-semibold text-gray-900">{credential.issueDate}</div>
                  </div>
                  <div className="sm:col-span-2">
                    <div className="text-sm text-gray-500 mb-1">Owner Address</div>
                    <div className="font-mono text-sm text-gray-700 bg-gray-50 p-2 rounded break-all">
                      {credential.owner}
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <div className="text-sm text-gray-500 mb-1">IPFS Hash</div>
                    <div className="font-mono text-sm text-gray-700 bg-gray-50 p-2 rounded break-all">
                      {credential.ipfsHash}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-semibold">Verified on Polygon Amoy Testnet</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {notFound && (
            <motion.div
              key="not-found"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-gradient-to-br from-red-50 to-rose-50 rounded-2xl border-2 border-red-200 p-8"
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center shrink-0">
                  <X className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">Credential Not Found</h3>
                  <p className="text-red-700 mb-4">
                    No credential with Token ID #{tokenId} was found on the blockchain
                  </p>
                  <p className="text-sm text-gray-600">
                    Please check the Token ID and try again. If you believe this is an error, contact the credential issuer.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Info Box */}
        <div className="mt-12 bg-blue-50 rounded-2xl border border-blue-200 p-6">
          <h3 className="font-bold text-gray-900 mb-2">How Verification Works</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <span>Every credential is minted as an NFT with a unique Token ID</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <span>Credential data is stored on IPFS and referenced on-chain</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <span>Verification happens instantly by querying the blockchain</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <span>Credentials cannot be forged or tampered with</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

