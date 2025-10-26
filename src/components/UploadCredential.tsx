import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Upload, FileCheck, Loader2, CheckCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function UploadCredential() {
  const { isConnected } = useAccount();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [ipfsHash, setIpfsHash] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [minting, setMinting] = useState(false);
  const [nftMinted, setNftMinted] = useState(false);
  const [tokenId, setTokenId] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      // Validate file type
      const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
      if (!validTypes.includes(selectedFile.type)) {
        setError('Please upload a PDF or image file (JPG, PNG)');
        return;
      }

      // Validate file size (max 10MB)
      if (selectedFile.size > 10 * 1024 * 1024) {
        setError('File size must be less than 10MB');
        return;
      }

      setFile(selectedFile);
      setError(null);
      setIpfsHash(null);
    }
  };

  const handleUpload = async () => {
    if (!file || !isConnected) return;

    setUploading(true);
    setError(null);

    try {
      // Simulate IPFS upload (in production, use Pinata API)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate mock IPFS hash
      const mockHash = `Qm${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
      setIpfsHash(mockHash);
    } catch (err) {
      setError('Failed to upload to IPFS. Please try again.');
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setIpfsHash(null);
    setError(null);
    setNftMinted(false);
    setTokenId(null);
  };

  if (!isConnected) {
    return (
      <div className="max-w-2xl mx-auto p-8 bg-white rounded-2xl border-2 border-gray-200 text-center">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
          <Upload className="h-8 w-8 text-gray-400" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Connect Your Wallet</h3>
        <p className="text-gray-600">
          Please connect your wallet to upload and mint credentials
        </p>
      </div>
    );
  }

  if (nftMinted && tokenId) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border-2 border-purple-200"
      >
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center mx-auto mb-6">
            <Sparkles className="h-10 w-10 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">NFT Minted Successfully!</h3>
          <p className="text-gray-600 mb-6">
            Your credential is now a verifiable NFT on the blockchain
          </p>

          <div className="space-y-4 mb-6">
            <div className="bg-white rounded-xl p-6">
              <div className="text-sm text-gray-500 mb-2">Token ID</div>
              <div className="font-mono text-2xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                #{tokenId}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6">
              <div className="text-sm text-gray-500 mb-2">IPFS Hash</div>
              <div className="font-mono text-sm text-gray-700 break-all bg-gray-50 p-3 rounded-lg">
                {ipfsHash}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6">
              <div className="text-sm text-gray-500 mb-2">Blockchain</div>
              <div className="font-semibold text-gray-900">Polygon Amoy Testnet</div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={reset}
              className="flex-1 px-6 py-3 rounded-xl border-2 border-gray-300 hover:border-gray-400 font-semibold transition-all"
            >
              Mint Another
            </button>
            <button
              className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold transition-all"
            >
              View My Credentials
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  if (ipfsHash) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto p-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border-2 border-green-200"
      >
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Upload Successful!</h3>
          <p className="text-gray-600 mb-6">
            Your credential has been uploaded to IPFS
          </p>

          <div className="bg-white rounded-xl p-6 mb-6">
            <div className="text-sm text-gray-500 mb-2">IPFS Hash</div>
            <div className="font-mono text-sm text-gray-900 break-all bg-gray-50 p-3 rounded-lg">
              {ipfsHash}
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={reset}
              className="flex-1 px-6 py-3 rounded-xl border-2 border-gray-300 hover:border-gray-400 font-semibold transition-all"
            >
              Upload Another
            </button>
            <button
              onClick={async () => {
                setMinting(true);
                // Simulate NFT minting
                await new Promise(resolve => setTimeout(resolve, 3000));
                const mockTokenId = Math.floor(Math.random() * 100000).toString();
                setTokenId(mockTokenId);
                setNftMinted(true);
                setMinting(false);
              }}
              disabled={minting}
              className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {minting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Minting...</span>
                </>
              ) : (
                <span>Mint NFT →</span>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl border-2 border-gray-200 p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Upload Credential</h3>

        {/* File Upload Area */}
        <div className="mb-6">
          <label
            htmlFor="file-upload"
            className={`
              relative block w-full p-12 border-2 border-dashed rounded-xl cursor-pointer transition-all
              ${file ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-500 hover:bg-blue-50'}
            `}
          >
            <input
              id="file-upload"
              type="file"
              className="sr-only"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              disabled={uploading}
            />
            <div className="text-center">
              {file ? (
                <>
                  <FileCheck className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <p className="text-lg font-semibold text-gray-900 mb-1">{file.name}</p>
                  <p className="text-sm text-gray-500">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </>
              ) : (
                <>
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-lg font-semibold text-gray-900 mb-1">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-gray-500">
                    PDF, JPG, PNG up to 10MB
                  </p>
                </>
              )}
            </div>
          </label>
        </div>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3"
            >
              <X className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Credential Details Form */}
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Credential Title
            </label>
            <input
              type="text"
              placeholder="e.g., Master's Degree in Computer Science"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Issued By
            </label>
            <input
              type="text"
              placeholder="e.g., MIT, Harvard University"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Issue Date
              </label>
              <input
                type="date"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Expiry Date (Optional)
              </label>
              <input
                type="date"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              />
            </div>
          </div>
        </div>

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          disabled={!file || uploading}
          className={`
            w-full px-6 py-4 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2
            ${!file || uploading
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl'
            }
          `}
        >
          {uploading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Uploading to IPFS...</span>
            </>
          ) : (
            <>
              <Upload className="h-5 w-5" />
              <span>Upload to IPFS</span>
            </>
          )}
        </button>

        {/* Info */}
        <p className="text-xs text-gray-500 text-center mt-4">
          Your credential will be stored on IPFS and minted as an NFT on Polygon
        </p>
      </div>
    </div>
  );
}

