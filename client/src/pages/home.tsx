import { PresaleCard } from '@/components/presale-card';
import { ConnectButton } from '@/components/connect-button';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center">
              <h1 className="text-xl sm:text-2xl font-bold text-black">PEPEWUFF</h1>
              <span className="ml-2 text-xs bg-black text-white px-2 py-1 rounded">PRESALE</span>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
        <PresaleCard />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="text-center text-gray-600">
            <p className="text-sm sm:text-base">&copy; 2024 PEPEWUFF Token. All rights reserved.</p>
            <div className="mt-4">
              <button className="inline-flex items-center px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12s5.374 12 12 12 12-5.373 12-12S18.626 0 12 0zm5.568 8.16c-.318 1.136-1.69 2.126-1.69 2.126s-.364.128-.862-.024c-.498-.152-1.084-.302-1.084-.302s-1.045.196-2.156.196c-1.111 0-2.156-.196-2.156-.196s-.586.15-1.084.302c-.498.152-.862.024-.862.024s-1.372-.99-1.69-2.126c-.318-1.136.045-2.283.045-2.283s.678-.906 1.588-1.306c.91-.4 1.902-.4 1.902-.4h.002s.992 0 1.902.4c.91.4 1.588 1.306 1.588 1.306s.363 1.147.045 2.283z"/>
                </svg>
                Join Telegram
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
