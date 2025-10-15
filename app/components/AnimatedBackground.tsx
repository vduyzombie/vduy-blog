'use client'

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden z-0 pointer-events-none">
      {/* Floating Icons */}
      <div className="animate-float-slow absolute top-[10%] left-[5%] opacity-20 dark:opacity-25 transition-all duration-500">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-100 to-purple-50 dark:from-purple-900/30 dark:to-purple-800/30 flex items-center justify-center border-2 border-purple-200 dark:border-purple-700/50 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-purple-500/50 transition-all duration-500">
          {/* Ethereum */}
          <svg className="w-14 h-14" viewBox="0 0 256 417" fill="none">
            <path d="M127.961 0l-2.795 9.5v275.668l2.795 2.79 127.962-75.638z" fill="#8A92B2"/>
            <path d="M127.962 0L0 212.32l127.962 75.639V154.158z" fill="#62688F"/>
            <path d="M127.961 312.187l-1.575 1.92v98.199l1.575 4.6L256 236.587z" fill="#8A92B2"/>
            <path d="M127.962 416.905v-104.72L0 236.585z" fill="#62688F"/>
          </svg>
        </div>
      </div>

      <div className="animate-float-medium absolute top-[60%] left-[15%] opacity-20 dark:opacity-25 transition-all duration-500">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-100 to-orange-50 dark:from-orange-900/30 dark:to-orange-800/30 flex items-center justify-center border-2 border-orange-200 dark:border-orange-700/50 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-orange-500/50 transition-all duration-500">
          {/* Bitcoin */}
          <svg className="w-14 h-14" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="#F7931A"/>
            <path d="M23.189 14.02c.314-2.096-1.283-3.223-3.465-3.975l.708-2.84-1.728-.43-.69 2.765c-.454-.114-.92-.22-1.385-.326l.695-2.783L15.596 6l-.708 2.839c-.376-.086-.746-.17-1.104-.26l.002-.009-2.384-.595-.46 1.846s1.283.294 1.256.312c.7.175.826.638.805 1.006l-.806 3.235c.048.012.11.03.18.057l-.183-.045-1.13 4.532c-.086.212-.303.531-.793.41.018.025-1.256-.313-1.256-.313l-.858 1.978 2.25.561c.418.105.828.215 1.231.318l-.715 2.872 1.727.43.708-2.84c.472.127.93.245 1.378.357l-.706 2.828 1.728.43.715-2.866c2.948.558 5.164.333 6.097-2.333.752-2.146-.037-3.385-1.588-4.192 1.13-.26 1.98-1.003 2.207-2.538zm-3.95 5.538c-.533 2.147-4.148.986-5.32.695l.95-3.805c1.172.293 4.929.872 4.37 3.11zm.535-5.569c-.487 1.953-3.495.96-4.47.717l.86-3.45c.975.243 4.118.696 3.61 2.733z" fill="#fff"/>
          </svg>
        </div>
      </div>

      <div className="animate-float-fast absolute top-[20%] right-[10%] opacity-20 dark:opacity-25 transition-all duration-500">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-100 to-pink-50 dark:from-pink-900/30 dark:to-pink-800/30 flex items-center justify-center border-2 border-pink-200 dark:border-pink-700/50 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-pink-500/50 transition-all duration-500">
          {/* Uniswap */}
          <svg className="w-14 h-14" viewBox="0 0 24 24" fill="#FF007A">
            <path d="M12.066 2c.012 0 .023.002.035.002 1.5.076 2.855.904 3.592 2.196.176.309.305.644.382.993.077.349.1.712.067 1.07-.066.717-.355 1.395-.816 1.916a3.297 3.297 0 01-1.47 1.01c-.577.19-1.206.22-1.8.086-.594-.133-1.133-.432-1.537-.85-.404-.417-.672-.942-.763-1.51-.046-.284-.056-.574-.028-.86.055-.573.256-1.126.584-1.6a3.299 3.299 0 011.383-1.136c.49-.226 1.035-.332 1.571-.317zm6.934 4c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zM5 9c1.657 0 3 1.343 3 3s-1.343 3-3 3-3-1.343-3-3 1.343-3 3-3zm7 4c1.657 0 3 1.343 3 3s-1.343 3-3 3-3-1.343-3-3 1.343-3 3-3z"/>
          </svg>
        </div>
      </div>

      <div className="animate-float-slow absolute bottom-[20%] right-[20%] opacity-20 dark:opacity-25 transition-all duration-500">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900/30 dark:to-blue-800/30 flex items-center justify-center border-2 border-blue-200 dark:border-blue-700/50 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-blue-500/50 transition-all duration-500">
          {/* Chainlink */}
          <svg className="w-14 h-14" viewBox="0 0 256 292" fill="#2A5ADA">
            <path d="M128 0l-27.787 16.045v32.09L128 64.18l27.787-16.045v-32.09z"/>
            <path d="M27.787 80.18L0 96.225v64.18l27.787 16.045 27.787-16.045v-64.18z"/>
            <path d="M228.213 80.18l-27.787-16.045-27.787 16.045v64.18l27.787 16.045 27.787-16.045z"/>
            <path d="M128 227.82l-27.787 16.045v32.09L128 291.955l27.787-16v-32.09z"/>
          </svg>
        </div>
      </div>

      <div className="animate-float-medium absolute bottom-[50%] left-[8%] opacity-20 dark:opacity-25 transition-all duration-500">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-100 to-purple-50 dark:from-purple-900/30 dark:to-purple-800/30 flex items-center justify-center border-2 border-purple-200 dark:border-purple-700/50 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-purple-500/50 transition-all duration-500">
          {/* Polygon */}
          <svg className="w-14 h-14" viewBox="0 0 38.4 33.5" fill="#8247E5">
            <path d="M29,10.2c-0.7-0.4-1.6-0.4-2.4,0L21,13.5l-3.8,2.1l-5.5,3.3c-0.7,0.4-1.6,0.4-2.4,0L5,16.3c-0.7-0.4-1.2-1.2-1.2-2.1v-5c0-0.8,0.4-1.6,1.2-2.1l4.3-2.5c0.7-0.4,1.6-0.4,2.4,0L16,7.2c0.7,0.4,1.2,1.2,1.2,2.1v3.3l3.8-2.2V7c0-0.8-0.4-1.6-1.2-2.1l-8-4.7c-0.7-0.4-1.6-0.4-2.4,0L1.2,5C0.4,5.4,0,6.2,0,7v9.4c0,0.8,0.4,1.6,1.2,2.1l8.1,4.7c0.7,0.4,1.6,0.4,2.4,0l5.5-3.2l3.8-2.2l5.5-3.2c0.7-0.4,1.6-0.4,2.4,0l4.3,2.5c0.7,0.4,1.2,1.2,1.2,2.1v5c0,0.8-0.4,1.6-1.2,2.1L29,28.8c-0.7,0.4-1.6,0.4-2.4,0l-4.3-2.5c-0.7-0.4-1.2-1.2-1.2-2.1V21l-3.8,2.2v3.3c0,0.8,0.4,1.6,1.2,2.1l8.1,4.7c0.7,0.4,1.6,0.4,2.4,0l8.1-4.7c0.7-0.4,1.2-1.2,1.2-2.1V17c0-0.8-0.4-1.6-1.2-2.1L29,10.2z"/>
          </svg>
        </div>
      </div>

      <div className="animate-float-fast absolute top-[45%] right-[5%] opacity-20 dark:opacity-25 transition-all duration-500">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-100 to-cyan-50 dark:from-cyan-900/30 dark:to-cyan-800/30 flex items-center justify-center border-2 border-cyan-200 dark:border-cyan-700/50 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-cyan-500/50 transition-all duration-500">
          {/* Aave */}
          <svg className="w-14 h-14" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="#B6509E"/>
            <path d="M12.116 14.404L16 6l3.884 8.404L16 21.768zM7 19l5-3 4 5-5 3z" fill="#fff"/>
          </svg>
        </div>
      </div>

      <div className="animate-float-slow absolute bottom-[10%] left-[25%] opacity-20 dark:opacity-25 transition-all duration-500">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-100 to-green-50 dark:from-green-900/30 dark:to-green-800/30 flex items-center justify-center border-2 border-green-200 dark:border-green-700/50 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-green-500/50 transition-all duration-500">
          {/* Compound */}
          <svg className="w-14 h-14" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" fill="#00D395"/>
            <path d="M16 6a1.5 1.5 0 011.5 1.5v17a1.5 1.5 0 01-3 0v-17A1.5 1.5 0 0116 6z" fill="#fff"/>
            <path d="M10 13a1.5 1.5 0 011.5 1.5v5a1.5 1.5 0 01-3 0v-5A1.5 1.5 0 0110 13zm12 0a1.5 1.5 0 011.5 1.5v5a1.5 1.5 0 01-3 0v-5A1.5 1.5 0 0122 13z" fill="#fff"/>
          </svg>
        </div>
      </div>

      <div className="animate-float-medium absolute top-[70%] right-[30%] opacity-20 dark:opacity-25 transition-all duration-500">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-100 to-indigo-50 dark:from-purple-900/30 dark:to-indigo-800/30 flex items-center justify-center border-2 border-purple-200 dark:border-purple-700/50 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-purple-500/50 transition-all duration-500">
          {/* Solana */}
          <svg className="w-14 h-14" viewBox="0 0 397.7 311.7" fill="none">
            <defs>
              <linearGradient id="solana-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor:'#00FFA3'}}/>
                <stop offset="100%" style={{stopColor:'#DC1FFF'}}/>
              </linearGradient>
            </defs>
            <path d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1z" fill="url(#solana-grad)"/>
            <path d="M64.6 3.8C67.1 1.4 70.4 0 73.8 0h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1z" fill="url(#solana-grad)"/>
            <path d="M333.1 120.1c-2.4-2.4-5.7-3.8-9.2-3.8H6.5c-5.8 0-8.7 7-4.6 11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h317.4c5.8 0 8.7-7 4.6-11.1z" fill="url(#solana-grad)"/>
          </svg>
        </div>
      </div>

      <div className="animate-float-fast absolute top-[35%] left-[35%] opacity-20 dark:opacity-25 transition-all duration-500">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-100 to-amber-50 dark:from-amber-900/30 dark:to-amber-800/30 flex items-center justify-center border-2 border-amber-200 dark:border-amber-700/50 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-amber-500/50 transition-all duration-500">
          {/* Pancakeswap */}
          <svg className="w-14 h-14" viewBox="0 0 32 32" fill="#D1884F">
            <circle cx="16" cy="10" r="5"/>
            <ellipse cx="16" cy="18" rx="10" ry="6"/>
            <path d="M16 24c-5.523 0-10-2.239-10-5v3c0 2.761 4.477 5 10 5s10-2.239 10-5v-3c0 2.761-4.477 5-10 5z" fillOpacity="0.9"/>
          </svg>
        </div>
      </div>

      {/* More Custom Icons */}
      <div className="animate-float-slow absolute top-[50%] right-[45%] opacity-20 dark:opacity-25 transition-all duration-500">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-100 to-red-50 dark:from-red-900/30 dark:to-red-800/30 flex items-center justify-center border-2 border-red-200 dark:border-red-700/50 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-red-500/50 transition-all duration-500">
          {/* Avalanche */}
          <svg className="w-14 h-14" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="#E84142"/>
            <path d="M11 22h3l5-9-5-9-5 9h2zm7-11l3 5h3l-5-9zm0 0l-3 5h-3l5-9z" fill="#fff"/>
          </svg>
        </div>
      </div>

      <div className="animate-float-medium absolute bottom-[30%] right-[15%] opacity-20 dark:opacity-25 transition-all duration-500">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-800/30 flex items-center justify-center border-2 border-blue-200 dark:border-blue-700/50 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-blue-500/50 transition-all duration-500">
          {/* Arbitrum */}
          <svg className="w-14 h-14" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="#28A0F0"/>
            <path d="M16 6l-8 14h4l4-7 4 7h4L16 6z" fill="#fff"/>
            <path d="M12 22l2 3h4l2-3H12z" fill="#fff"/>
          </svg>
        </div>
      </div>

      <div className="animate-float-fast absolute top-[80%] left-[40%] opacity-20 dark:opacity-25 transition-all duration-500">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-100 to-pink-50 dark:from-red-900/30 dark:to-pink-800/30 flex items-center justify-center border-2 border-red-200 dark:border-red-700/50 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-red-500/50 transition-all duration-500">
          {/* Optimism */}
          <svg className="w-14 h-14" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="#FF0420"/>
            <path d="M11 13c0-2 1.5-3.5 3.5-3.5S18 11 18 13v6h-2v-6c0-1-.5-1.5-1.5-1.5S13 12 13 13v6h-2v-6zm10 0c0-2 1.5-3.5 3.5-3.5h1v2h-1c-1 0-1.5.5-1.5 1.5v6h-2v-6z" fill="#fff"/>
          </svg>
        </div>
      </div>

      <div className="animate-float-medium absolute top-[15%] left-[50%] opacity-20 dark:opacity-25 transition-all duration-500">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-800/30 flex items-center justify-center border-2 border-blue-200 dark:border-blue-700/50 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-blue-500/50 transition-all duration-500">
          {/* Cardano */}
          <svg className="w-14 h-14" viewBox="0 0 32 32" fill="#0033AD">
            <circle cx="16" cy="8" r="2"/>
            <circle cx="16" cy="24" r="2"/>
            <circle cx="8" cy="16" r="2"/>
            <circle cx="24" cy="16" r="2"/>
            <circle cx="11" cy="11" r="1.5"/>
            <circle cx="21" cy="11" r="1.5"/>
            <circle cx="11" cy="21" r="1.5"/>
            <circle cx="21" cy="21" r="1.5"/>
            <circle cx="16" cy="16" r="3"/>
          </svg>
        </div>
      </div>

      <div className="animate-float-fast absolute bottom-[40%] left-[70%] opacity-20 dark:opacity-25 transition-all duration-500">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-100 to-rose-50 dark:from-pink-900/30 dark:to-rose-800/30 flex items-center justify-center border-2 border-pink-200 dark:border-pink-700/50 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-pink-500/50 transition-all duration-500">
          {/* SushiSwap */}
          <svg className="w-14 h-14" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="#0E0F23"/>
            <path d="M10 12c0-1 .5-2 1.5-2h9c1 0 1.5 1 1.5 2v3h-12v-3zm0 5h12v5c0 1-.5 2-1.5 2h-9c-1 0-1.5-1-1.5-2v-5z" fill="#FA52A0"/>
            <circle cx="13" cy="14" r="1" fill="#fff"/>
            <circle cx="19" cy="14" r="1" fill="#fff"/>
          </svg>
        </div>
      </div>

      <div className="animate-float-slow absolute top-[25%] left-[75%] opacity-20 dark:opacity-25 transition-all duration-500">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-100 to-orange-50 dark:from-yellow-900/30 dark:to-orange-800/30 flex items-center justify-center border-2 border-yellow-200 dark:border-yellow-700/50 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-yellow-500/50 transition-all duration-500">
          {/* Curve */}
          <svg className="w-14 h-14" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="#40649F"/>
            <path d="M8 16c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="#FFE600" strokeWidth="2" fill="none"/>
            <path d="M8 16c0 4.4 3.6 8 8 8s8-3.6 8-8" stroke="#FFE600" strokeWidth="2" fill="none"/>
          </svg>
        </div>
      </div>

      <div className="animate-float-medium absolute bottom-[15%] right-[50%] opacity-20 dark:opacity-25 transition-all duration-500">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-slate-100 to-gray-50 dark:from-slate-900/30 dark:to-gray-800/30 flex items-center justify-center border-2 border-slate-200 dark:border-slate-700/50 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-slate-500/50 transition-all duration-500">
          {/* Balancer */}
          <svg className="w-14 h-14" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="#1E1E1E"/>
            <circle cx="12" cy="12" r="3" fill="#fff"/>
            <circle cx="20" cy="12" r="2.5" fill="#fff" fillOpacity="0.7"/>
            <circle cx="12" cy="20" r="2.5" fill="#fff" fillOpacity="0.7"/>
            <circle cx="20" cy="20" r="3" fill="#fff"/>
          </svg>
        </div>
      </div>

      <div className="animate-float-fast absolute top-[55%] left-[60%] opacity-20 dark:opacity-25 transition-all duration-500">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-100 to-blue-50 dark:from-indigo-900/30 dark:to-blue-800/30 flex items-center justify-center border-2 border-indigo-200 dark:border-indigo-700/50 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-indigo-500/50 transition-all duration-500">
          {/* Cosmos */}
          <svg className="w-14 h-14" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="#2E3148"/>
            <circle cx="16" cy="16" r="3" fill="#fff"/>
            <circle cx="16" cy="8" r="2" fill="#B7B9C8"/>
            <circle cx="16" cy="24" r="2" fill="#B7B9C8"/>
            <circle cx="24" cy="16" r="2" fill="#B7B9C8"/>
            <circle cx="8" cy="16" r="2" fill="#B7B9C8"/>
          </svg>
        </div>
      </div>
    </div>
  )
}

