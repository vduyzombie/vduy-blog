import Link from 'next/link'

export default function AuditsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="mb-16">
        <div className="divider mb-6"></div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold serif text-stone-900 dark:text-stone-100 mb-6 leading-tight">
          Security Audit Portfolio
          </h1>
        <p className="text-xl text-stone-600 dark:text-stone-400 leading-relaxed max-w-3xl">
          A collection of smart contract security audits and vulnerability assessments I&apos;ve conducted for various blockchain protocols and DeFi applications.
        </p>
          </div>
          
      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8 mb-16">
        {/* Left Column - Main Info */}
        <div className="lg:col-span-2 space-y-12">
          {/* Featured Audits */}
          <section>
            <h2 className="text-2xl font-bold serif text-stone-900 dark:text-stone-100 mb-6 editorial-border">
              Featured Audits
            </h2>
            
            <div className="space-y-8">
              {/* Audit 1 */}
              <article className="bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold serif text-stone-900 dark:text-stone-100 mb-2">
                      DeFi Lending Protocol
                    </h3>
                    <p className="text-sm text-stone-500 dark:text-stone-400">Q4 2024 • Ethereum Mainnet</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-semibold border border-green-200 dark:border-green-700">
                    Completed
                  </span>
                </div>
                <p className="text-stone-600 dark:text-stone-400 mb-4 leading-relaxed">
                  Comprehensive security audit of a decentralized lending protocol with complex collateral management 
                  and flash loan functionality. Identified and resolved 3 critical vulnerabilities and 12 medium-severity issues.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-2 py-1 bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-300">Solidity</span>
                  <span className="text-xs px-2 py-1 bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-300">DeFi</span>
                  <span className="text-xs px-2 py-1 bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-300">Lending</span>
                </div>
              </article>

              {/* Audit 2 */}
              <article className="bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold serif text-stone-900 dark:text-stone-100 mb-2">
                      NFT Marketplace & Auction System
                    </h3>
                    <p className="text-sm text-stone-500 dark:text-stone-400">Q3 2024 • Polygon</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-semibold border border-green-200 dark:border-green-700">
                    Completed
                  </span>
                </div>
                <p className="text-stone-600 dark:text-stone-400 mb-4 leading-relaxed">
                  Security review of an NFT marketplace with Dutch auction mechanics and royalty distribution. 
                  Discovered edge cases in auction logic and optimized gas efficiency by 40%.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-2 py-1 bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-300">ERC-721</span>
                  <span className="text-xs px-2 py-1 bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-300">NFT</span>
                  <span className="text-xs px-2 py-1 bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-300">Marketplace</span>
                </div>
              </article>

              {/* Audit 3 */}
              <article className="bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold serif text-stone-900 dark:text-stone-100 mb-2">
                      Cross-Chain Bridge Protocol
                    </h3>
                    <p className="text-sm text-stone-500 dark:text-stone-400">Q2 2024 • Multi-chain</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-semibold border border-green-200 dark:border-green-700">
                    Completed
                  </span>
                </div>
                <p className="text-stone-600 dark:text-stone-400 mb-4 leading-relaxed">
                  In-depth audit of a cross-chain bridge supporting Ethereum, BSC, and Arbitrum. 
                  Focused on message validation, replay protection, and consensus mechanisms.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-2 py-1 bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-300">Bridge</span>
                  <span className="text-xs px-2 py-1 bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-300">Multi-chain</span>
                  <span className="text-xs px-2 py-1 bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-300">Security</span>
                </div>
              </article>

              {/* Audit 4 */}
              <article className="bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold serif text-stone-900 dark:text-stone-100 mb-2">
                      DAO Governance System
                    </h3>
                    <p className="text-sm text-stone-500 dark:text-stone-400">Q1 2024 • Ethereum</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-semibold border border-green-200 dark:border-green-700">
                    Completed
                  </span>
                </div>
                <p className="text-stone-600 dark:text-stone-400 mb-4 leading-relaxed">
                  Audit of a governance protocol with delegated voting, proposal execution, and timelock mechanisms. 
                  Ensured proper access control and prevented potential governance attacks.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-2 py-1 bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-300">Governance</span>
                  <span className="text-xs px-2 py-1 bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-300">DAO</span>
                  <span className="text-xs px-2 py-1 bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-300">Voting</span>
                </div>
              </article>
            </div>
          </section>

          {/* Methodology */}
          <section className="bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 p-8">
            <h2 className="text-2xl font-bold serif text-stone-900 dark:text-stone-100 mb-4">
              Audit Methodology
            </h2>
            <p className="text-stone-600 dark:text-stone-400 mb-6 leading-relaxed">
              Each audit combines manual code review with automated security tools. I focus on identifying critical 
              vulnerabilities, analyzing attack vectors, and providing detailed remediation guidance that follows 
              industry best practices.
            </p>
            <Link 
              href="/blog"
              className="inline-flex items-center gap-2 text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 font-medium"
            >
              Read my security insights
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </section>
            </div>
            
        {/* Right Column - Sidebar */}
        <div className="space-y-8">
          {/* Stats Card */}
          <div className="bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 p-6">
            <h3 className="text-lg font-bold serif text-stone-900 dark:text-stone-100 mb-6">Audit Statistics</h3>
            <div className="space-y-4">
              <div>
                <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">15+</div>
                <div className="text-sm text-stone-600 dark:text-stone-400">Projects Audited</div>
              </div>
              <div className="border-t border-stone-200 dark:border-stone-700 pt-4">
                <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">50+</div>
                <div className="text-sm text-stone-600 dark:text-stone-400">Vulnerabilities Found</div>
              </div>
              <div className="border-t border-stone-200 dark:border-stone-700 pt-4">
                <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">$10M+</div>
                <div className="text-sm text-stone-600 dark:text-stone-400">TVL Secured</div>
              </div>
            </div>
          </div>

          {/* Specializations */}
          <div className="bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 p-6">
            <h3 className="text-lg font-bold serif text-stone-900 dark:text-stone-100 mb-4">Specializations</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
                <span className="text-sm text-stone-700 dark:text-stone-300">DeFi Protocols & AMMs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
                <span className="text-sm text-stone-700 dark:text-stone-300">NFT & Token Standards</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
                <span className="text-sm text-stone-700 dark:text-stone-300">Governance Systems</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
                <span className="text-sm text-stone-700 dark:text-stone-300">Cross-chain Bridges</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
                <span className="text-sm text-stone-700 dark:text-stone-300">Staking & Vesting</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
                <span className="text-sm text-stone-700 dark:text-stone-300">Upgradeable Contracts</span>
              </li>
            </ul>
            </div>
            
          {/* Technologies */}
          <div className="bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 p-6">
            <h3 className="text-lg font-bold serif text-stone-900 dark:text-stone-100 mb-4">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-300 text-xs border border-stone-200 dark:border-stone-600">Solidity</span>
              <span className="px-3 py-1 bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-300 text-xs border border-stone-200 dark:border-stone-600">Vyper</span>
              <span className="px-3 py-1 bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-300 text-xs border border-stone-200 dark:border-stone-600">Hardhat</span>
              <span className="px-3 py-1 bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-300 text-xs border border-stone-200 dark:border-stone-600">Foundry</span>
              <span className="px-3 py-1 bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-300 text-xs border border-stone-200 dark:border-stone-600">Slither</span>
              <span className="px-3 py-1 bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-300 text-xs border border-stone-200 dark:border-stone-600">Mythril</span>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 p-6">
            <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100 mb-4 uppercase tracking-wider">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/" className="block text-sm text-stone-600 dark:text-stone-400 hover:text-amber-600 dark:hover:text-amber-400 transition">
                ← Back to Home
              </Link>
              <Link href="/blog" className="block text-sm text-stone-600 dark:text-stone-400 hover:text-amber-600 dark:hover:text-amber-400 transition">
                Read Articles
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
