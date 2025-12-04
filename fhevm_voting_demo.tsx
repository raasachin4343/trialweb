import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle, Lock, Vote, Users, BarChart3, Key, Loader2 } from 'lucide-react';

const FHEVMVotingDemo = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [walletConnected, setWalletConnected] = useState(false);
  const [userAddress, setUserAddress] = useState('');
  const [hasVoted, setHasVoted] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [votingPhase, setVotingPhase] = useState('active');
  const [encryptedVoteData, setEncryptedVoteData] = useState('');
  const [fheKeyGenerated, setFheKeyGenerated] = useState(false);

  const candidates = [
    { id: 1, name: 'Alice Johnson', party: 'Tech Progress', color: 'bg-blue-500' },
    { id: 2, name: 'Bob Williams', party: 'Innovation First', color: 'bg-green-500' },
    { id: 3, name: 'Carol Martinez', party: 'Digital Rights', color: 'bg-purple-500' }
  ];

  const [voteCount, setVoteCount] = useState({
    1: 0, 2: 0, 3: 0
  });

  const connectWallet = async () => {
    setIsProcessing(true);
    setTimeout(() => {
      const mockAddress = '0x' + Math.random().toString(16).substr(2, 40);
      setUserAddress(mockAddress);
      setWalletConnected(true);
      setIsProcessing(false);
    }, 1500);
  };

  const generateFHEKeys = async () => {
    setIsProcessing(true);
    setTimeout(() => {
      setFheKeyGenerated(true);
      setIsProcessing(false);
    }, 2000);
  };

  const castVote = async () => {
    if (!selectedCandidate) return;
    
    setIsProcessing(true);
    
    // Simulate FHE encryption
    setTimeout(() => {
      const mockEncryptedVote = 'fhe_enc_' + btoa(JSON.stringify({
        candidate: selectedCandidate,
        timestamp: Date.now(),
        voter: userAddress.slice(0, 10)
      })).slice(0, 40) + '...';
      
      setEncryptedVoteData(mockEncryptedVote);
      
      setTimeout(() => {
        setHasVoted(true);
        setVoteCount(prev => ({
          ...prev,
          [selectedCandidate]: prev[selectedCandidate] + 1
        }));
        setIsProcessing(false);
      }, 1500);
    }, 2000);
  };

  const endVoting = () => {
    setVotingPhase('ended');
  };

  const totalVotes = Object.values(voteCount).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Lock className="w-12 h-12 text-purple-400" />
            <h1 className="text-4xl font-bold">FHEVM Confidential Voting</h1>
          </div>
          <p className="text-purple-200 text-lg">
            Powered by Zama's Fully Homomorphic Encryption
          </p>
        </div>

        {/* Status Bar */}
        <div className="bg-slate-800/50 backdrop-blur rounded-lg p-4 mb-6 border border-purple-500/30">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${walletConnected ? 'bg-green-400' : 'bg-red-400'} animate-pulse`} />
              <span className="text-sm">
                {walletConnected ? `Connected: ${userAddress.slice(0, 6)}...${userAddress.slice(-4)}` : 'Not Connected'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span className="text-sm">{totalVotes} Total Votes</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                votingPhase === 'active' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'
              }`}>
                {votingPhase === 'active' ? 'Voting Active' : 'Voting Ended'}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {['overview', 'vote', 'results', 'technical'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg font-semibold transition whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-800/50 text-purple-200 hover:bg-slate-700/50'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur rounded-lg p-6 border border-purple-500/30">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Lock className="w-6 h-6" />
                What is FHEVM?
              </h2>
              <p className="text-purple-100 mb-4">
                Zama's FHEVM (Fully Homomorphic Encryption Virtual Machine) allows smart contracts to perform computations on encrypted data without ever decrypting it. This enables true privacy-preserving applications on blockchain.
              </p>
              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-purple-900/30 p-4 rounded-lg">
                  <h3 className="font-bold mb-2">🔐 End-to-End Encryption</h3>
                  <p className="text-sm text-purple-200">Votes remain encrypted from submission to counting</p>
                </div>
                <div className="bg-purple-900/30 p-4 rounded-lg">
                  <h3 className="font-bold mb-2">🧮 Encrypted Computation</h3>
                  <p className="text-sm text-purple-200">Count votes without decrypting individual ballots</p>
                </div>
                <div className="bg-purple-900/30 p-4 rounded-lg">
                  <h3 className="font-bold mb-2">🔍 Verifiable Results</h3>
                  <p className="text-sm text-purple-200">Transparent process while maintaining voter privacy</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur rounded-lg p-6 border border-purple-500/30">
              <h2 className="text-2xl font-bold mb-4">How This Demo Works</h2>
              <ol className="space-y-3 text-purple-100">
                <li className="flex gap-3">
                  <span className="font-bold text-purple-400">1.</span>
                  <span>Connect your wallet to participate in the voting process</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-purple-400">2.</span>
                  <span>Generate FHE keys for encrypting your vote</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-purple-400">3.</span>
                  <span>Cast your vote - it's encrypted client-side before submission</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-purple-400">4.</span>
                  <span>Smart contract processes encrypted votes using FHE operations</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-purple-400">5.</span>
                  <span>Results are computed without revealing individual votes</span>
                </li>
              </ol>
            </div>
          </div>
        )}

        {/* Vote Tab */}
        {activeTab === 'vote' && (
          <div className="space-y-6">
            {!walletConnected ? (
              <div className="bg-slate-800/50 backdrop-blur rounded-lg p-8 border border-purple-500/30 text-center">
                <Lock className="w-16 h-16 mx-auto mb-4 text-purple-400" />
                <h2 className="text-2xl font-bold mb-4">Connect Wallet to Vote</h2>
                <p className="text-purple-200 mb-6">
                  Connect your wallet to participate in this confidential voting demo
                </p>
                <button
                  onClick={connectWallet}
                  disabled={isProcessing}
                  className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mx-auto"
                >
                  {isProcessing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Key className="w-5 h-5" />}
                  {isProcessing ? 'Connecting...' : 'Connect Wallet'}
                </button>
              </div>
            ) : !fheKeyGenerated ? (
              <div className="bg-slate-800/50 backdrop-blur rounded-lg p-8 border border-purple-500/30 text-center">
                <Key className="w-16 h-16 mx-auto mb-4 text-purple-400" />
                <h2 className="text-2xl font-bold mb-4">Generate FHE Keys</h2>
                <p className="text-purple-200 mb-6">
                  Generate encryption keys to secure your vote using Fully Homomorphic Encryption
                </p>
                <button
                  onClick={generateFHEKeys}
                  disabled={isProcessing}
                  className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mx-auto"
                >
                  {isProcessing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Lock className="w-5 h-5" />}
                  {isProcessing ? 'Generating Keys...' : 'Generate Keys'}
                </button>
              </div>
            ) : hasVoted ? (
              <div className="bg-slate-800/50 backdrop-blur rounded-lg p-8 border border-green-500/30 text-center">
                <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-400" />
                <h2 className="text-2xl font-bold mb-4">Vote Recorded!</h2>
                <p className="text-green-200 mb-4">
                  Your encrypted vote has been successfully submitted to the blockchain
                </p>
                <div className="bg-slate-900/50 p-4 rounded-lg mb-4">
                  <p className="text-xs text-purple-300 mb-2">Encrypted Vote Data:</p>
                  <p className="text-xs font-mono text-purple-200 break-all">{encryptedVoteData}</p>
                </div>
                <p className="text-sm text-purple-300">
                  Your vote remains encrypted and private. Only the final tallies will be revealed.
                </p>
              </div>
            ) : (
              <div className="bg-slate-800/50 backdrop-blur rounded-lg p-6 border border-purple-500/30">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Vote className="w-6 h-6" />
                  Cast Your Vote
                </h2>
                
                <div className="space-y-4 mb-6">
                  {candidates.map(candidate => (
                    <button
                      key={candidate.id}
                      onClick={() => setSelectedCandidate(candidate.id)}
                      className={`w-full p-6 rounded-lg border-2 transition text-left ${
                        selectedCandidate === candidate.id
                          ? 'border-purple-400 bg-purple-900/50'
                          : 'border-slate-700 bg-slate-800/30 hover:border-purple-500/50'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 ${candidate.color} rounded-full flex items-center justify-center text-2xl font-bold`}>
                          {candidate.name[0]}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold">{candidate.name}</h3>
                          <p className="text-purple-300">{candidate.party}</p>
                        </div>
                        {selectedCandidate === candidate.id && (
                          <CheckCircle className="w-6 h-6 text-purple-400" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                <button
                  onClick={castVote}
                  disabled={!selectedCandidate || isProcessing || votingPhase !== 'active'}
                  className="w-full bg-purple-600 hover:bg-purple-700 px-6 py-4 rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Encrypting & Submitting...
                    </>
                  ) : (
                    <>
                      <Lock className="w-5 h-5" />
                      Submit Encrypted Vote
                    </>
                  )}
                </button>

                {encryptedVoteData && (
                  <div className="mt-4 bg-slate-900/50 p-4 rounded-lg">
                    <p className="text-xs text-purple-300 mb-2">Preview: Encrypted Vote Data</p>
                    <p className="text-xs font-mono text-purple-200 break-all">{encryptedVoteData}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Results Tab */}
        {activeTab === 'results' && (
          <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur rounded-lg p-6 border border-purple-500/30">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <BarChart3 className="w-6 h-6" />
                  Live Results
                </h2>
                {votingPhase === 'active' && walletConnected && (
                  <button
                    onClick={endVoting}
                    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm font-semibold transition"
                  >
                    End Voting
                  </button>
                )}
              </div>

              {votingPhase === 'active' && (
                <div className="bg-purple-900/30 p-4 rounded-lg mb-6 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-purple-200">
                      <strong>Privacy Note:</strong> Results are computed on encrypted votes using FHE. 
                      Individual votes remain private and cannot be traced back to voters.
                    </p>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                {candidates.map(candidate => {
                  const votes = voteCount[candidate.id];
                  const percentage = totalVotes > 0 ? (votes / totalVotes * 100).toFixed(1) : 0;
                  
                  return (
                    <div key={candidate.id} className="bg-slate-900/50 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 ${candidate.color} rounded-full flex items-center justify-center font-bold`}>
                            {candidate.name[0]}
                          </div>
                          <div>
                            <h3 className="font-bold">{candidate.name}</h3>
                            <p className="text-xs text-purple-300">{candidate.party}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold">{votes}</p>
                          <p className="text-xs text-purple-300">{percentage}%</p>
                        </div>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                        <div
                          className={`h-full ${candidate.color} transition-all duration-500`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 text-center text-purple-300">
                <p className="text-sm">Total Votes: <span className="font-bold text-white">{totalVotes}</span></p>
              </div>
            </div>
          </div>
        )}

        {/* Technical Tab */}
        {activeTab === 'technical' && (
          <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur rounded-lg p-6 border border-purple-500/30">
              <h2 className="text-2xl font-bold mb-4">FHEVM Technical Overview</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-purple-400 mb-2">Smart Contract Architecture</h3>
                  <div className="bg-slate-900/50 p-4 rounded-lg">
                    <pre className="text-xs text-purple-200 overflow-x-auto">
{`// Solidity contract using FHEVM
import "fhevm/lib/TFHE.sol";

contract ConfidentialVoting {
    mapping(uint => euint32) private voteCounts;
    mapping(address => ebool) private hasVoted;
    
    function vote(einput encryptedChoice) public {
        euint32 choice = TFHE.asEuint32(encryptedChoice);
        
        // Increment encrypted vote count
        voteCounts[choice] = TFHE.add(
            voteCounts[choice], 
            TFHE.asEuint32(1)
        );
        
        hasVoted[msg.sender] = TFHE.asEbool(true);
    }
}`}
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-purple-400 mb-2">FHE Operations</h3>
                  <div className="bg-slate-900/50 p-4 rounded-lg space-y-2">
                    <p className="text-sm text-purple-200"><strong>euint32:</strong> Encrypted 32-bit unsigned integer</p>
                    <p className="text-sm text-purple-200"><strong>ebool:</strong> Encrypted boolean value</p>
                    <p className="text-sm text-purple-200"><strong>TFHE.add():</strong> Addition on encrypted values</p>
                    <p className="text-sm text-purple-200"><strong>TFHE.decrypt():</strong> Reveal encrypted results (admin only)</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-purple-400 mb-2">Privacy Guarantees</h3>
                  <ul className="list-disc list-inside space-y-2 text-purple-200">
                    <li>Votes encrypted client-side before blockchain submission</li>
                    <li>Smart contract never sees plaintext votes</li>
                    <li>Computations performed on encrypted data using FHE</li>
                    <li>Results decrypted only after voting ends</li>
                    <li>No link between voter address and vote choice</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-purple-400 mb-2">Network Information</h3>
                  <div className="bg-slate-900/50 p-4 rounded-lg space-y-2 text-sm">
                    <p className="text-purple-200"><strong>Network:</strong> Zama Devnet</p>
                    <p className="text-purple-200"><strong>Chain ID:</strong> 9000</p>
                    <p className="text-purple-200"><strong>RPC:</strong> https://devnet.zama.ai</p>
                    <p className="text-purple-200"><strong>TFHE Library:</strong> v0.4.0</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur rounded-lg p-6 border border-purple-500/30">
              <h2 className="text-2xl font-bold mb-4">Resources</h2>
              <div className="space-y-2">
                <a href="https://docs.zama.ai/fhevm" className="block text-purple-400 hover:text-purple-300 transition">
                  📚 FHEVM Documentation
                </a>
                <a href="https://github.com/zama-ai/fhevm" className="block text-purple-400 hover:text-purple-300 transition">
                  💻 GitHub Repository
                </a>
                <a href="https://www.zama.ai/" className="block text-purple-400 hover:text-purple-300 transition">
                  🌐 Zama Website
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FHEVMVotingDemo;