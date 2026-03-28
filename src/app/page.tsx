"use client";

import { useState } from "react";
import { generateText } from "ai";
import { createDeepSeek } from "@ai-sdk/deepseek";

const API_KEY = "sk-48987c1a1dc246ecb1b52a01647e8b16";
const API_URL = "https://api.deepseek.com/v1";
const model = createDeepSeek({ apiKey: API_KEY, baseURL: API_URL })("deepseek-chat");

export default function TokenomicsPage() {
  const [formData, setFormData] = useState({
    tokenName: "",
    tokenSymbol: "",
    totalSupply: "",
    tokenType: "",
    initialMarketCap: "",
    initialPrice: "",
    vestingSchedule: "",
    useCases: "",
    inflationModel: "",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOutput("");

    try {
      const { text } = await generateText({
        model,
        prompt: `You are an expert tokenomics designer and DeFi strategist. Generate a comprehensive tokenomics model document for:

- Token Name: ${formData.tokenName || "Not specified"}
- Token Symbol: ${formData.tokenSymbol || "Not specified"}
- Total Supply: ${formData.totalSupply || "Not specified"}
- Token Type: ${formData.tokenType || "Utility Token"}
- Initial Market Cap: ${formData.initialMarketCap || "Not specified"}
- Initial Price: ${formData.initialPrice || "Not specified"}
- Vesting Schedule: ${formData.vestingSchedule || "Standard (4-year cliff, 1-year unlock)"}
- Use Cases: ${formData.useCases || "Governance, staking rewards, fee payment"}
- Inflation Model: ${formData.inflationModel || "Deflationary with token burns"}

Generate a comprehensive tokenomics document in Markdown with:

1. **Executive Summary** - Token overview and key metrics at a glance
2. **Token Utility** - Detailed breakdown of all token use cases
3. **Token Distribution** - Suggested allocation across stakeholders (team, community, investors, treasury, airdrops)
4. **Supply Model** - Total supply, inflation/deflation mechanics, burn mechanisms
5. **Vesting Schedule** - Cliff periods, unlock schedules, release curves for each allocation
6. **Pricing & Market Cap** - Initial pricing logic, FDMC calculation, market cap projections
7. **Staking & Rewards** - APY models, reward distribution mechanics
8. **Governance Tokenomics** - Voting power, quorum requirements, proposal costs
9. **Token Burn Mechanisms** - Buyback and burn, revenue-based burns, scarcity models
10. **Economic Risk Analysis** - Inflation risks, concentration risks, incentive misalignment
11. **Launch Timeline** - Suggested launch sequence and milestones

Use industry-standard percentages and models (e.g., 4-year team vesting, 1-year cliff, 15% ecosystem allocation).`,
      });
      setOutput(text);
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => navigator.clipboard.writeText(output);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-amber-950 to-orange-950 text-white">
      <div className="container mx-auto px-4 py-10 max-w-5xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent mb-2">
            💰 Tokenomics Model Generator
          </h1>
          <p className="text-slate-400">Design comprehensive token economics for your project</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-amber-300">Token Details</h2>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Token Name</label>
                <input
                  name="tokenName"
                  value={formData.tokenName}
                  onChange={handleChange}
                  placeholder="e.g. Ethereum"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Token Symbol</label>
                <input
                  name="tokenSymbol"
                  value={formData.tokenSymbol}
                  onChange={handleChange}
                  placeholder="e.g. ETH"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Total Supply</label>
                <input
                  name="totalSupply"
                  value={formData.totalSupply}
                  onChange={handleChange}
                  placeholder="e.g. 1,000,000,000"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Token Type</label>
                <select
                  name="tokenType"
                  value={formData.tokenType}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="">Select</option>
                  <option value="Utility Token">Utility Token</option>
                  <option value="Governance Token">Governance Token</option>
                  <option value="Security Token">Security Token</option>
                  <option value="Memecoin">Memecoin</option>
                  <option value="Stablecoin">Stablecoin</option>
                  <option value="Wrapped Token">Wrapped Token</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Initial Market Cap</label>
                <input
                  name="initialMarketCap"
                  value={formData.initialMarketCap}
                  onChange={handleChange}
                  placeholder="e.g. $5,000,000"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Initial Price</label>
                <input
                  name="initialPrice"
                  value={formData.initialPrice}
                  onChange={handleChange}
                  placeholder="e.g. $0.05"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1">Vesting Schedule</label>
              <select
                name="vestingSchedule"
                value={formData.vestingSchedule}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-500"
              >
                <option value="">Select</option>
                <option value="Standard (4-year cliff, 1-year unlock)">Standard (4-year cliff, 1-year unlock)</option>
                <option value="Aggressive (2-year cliff, quarterly)">Aggressive (2-year cliff, quarterly)</option>
                <option value="Community-first (1-year unlock)">Community-first (1-year unlock)</option>
                <option value="No cliff, linear 3-year">No cliff, linear 3-year</option>
                <option value="Custom">Custom</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1">Use Cases</label>
              <textarea
                name="useCases"
                value={formData.useCases}
                onChange={handleChange}
                rows={2}
                placeholder="e.g. Governance voting, staking rewards, protocol fee payment"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 resize-none"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1">Inflation Model</label>
              <select
                name="inflationModel"
                value={formData.inflationModel}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-500"
              >
                <option value="">Select</option>
                <option value="Deflationary with token burns">Deflationary with token burns</option>
                <option value="Fixed supply, no inflation">Fixed supply, no inflation</option>
                <option value="Inflationary with staking rewards">Inflationary with staking rewards</option>
                <option value="Hybrid (inflationary for rewards, deflationary overall)">Hybrid</option>
                <option value="Elastic supply (rebasing)">Elastic supply (rebasing)</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all"
            >
              {loading ? "Designing Tokenomics... 💰" : "Generate Tokenomics Model 🚀"}
            </button>

            {error && (
              <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{error}</p>
            )}
          </form>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-amber-300">Generated Model</h2>
              {output && (
                <button onClick={handleCopy} className="text-sm text-amber-400 hover:text-amber-300 transition-colors">
                  📋 Copy
                </button>
              )}
            </div>

            {output ? (
              <div className="flex-1 overflow-auto">
                <div className="prose prose-invert prose-sm max-w-none text-slate-200 whitespace-pre-wrap">
                  {output}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-slate-500">
                <p className="text-center">Your tokenomics model will appear here...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
