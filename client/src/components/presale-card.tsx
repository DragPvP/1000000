import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { CountdownTimer } from './countdown-timer';
import { CurrencySelector } from './currency-selector';
import { PurchaseForm } from './purchase-form';
import { ConnectButton } from './connect-button';
import { usePresaleData } from '@/hooks/use-presale';
import { useAppKitAccount } from '@reown/appkit/react';
import type { CurrencyId } from '@/lib/constants';

export function PresaleCard() {
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyId>('ETH');
  const { data: presaleData, isLoading, isFetching } = usePresaleData();
  const { isConnected, address } = useAppKitAccount();

  if (isLoading && !presaleData) {
    return (
      <Card className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="p-8 space-y-6">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-48 w-full" />
        </div>
      </Card>
    );
  }

  return (
    <Card className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      {/* Header Section */}
      <div className="text-center py-6 sm:py-8 bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
        <h2 className="text-2xl sm:text-4xl font-bold text-black mb-2">BUY $PEPEWUFF</h2>
        <p className="text-sm sm:text-base text-gray-600 px-4">Join the presale and secure your tokens</p>
      </div>

      {/* Countdown Timer */}
      {presaleData && (
        <CountdownTimer targetDate={presaleData.stageEndTime} />
      )}

      {/* Progress Section */}
      <div className="p-4 sm:p-6 bg-white border-b border-gray-200">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm sm:text-lg font-semibold text-black">
            USD RAISED: ${presaleData ? parseFloat(presaleData.totalRaised).toLocaleString() : '0'}
          </span>
          <span className="text-sm sm:text-lg font-semibold text-black">
            {presaleData?.percentage || '0'}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4 shadow-inner">
          <div 
            className="progress-bar h-4 rounded-full" 
            style={{ width: `${presaleData?.percentage || 0}%` }}
          />
        </div>
        <div className="text-center mt-4 py-2 border-2 border-dashed border-gray-300">
          <span className="text-sm sm:text-base text-gray-600 font-medium">
            $1 USDT = {presaleData?.currentRate || '65'} $PEPEWUFF
          </span>
        </div>
      </div>

      {/* Currency Selector */}
      <CurrencySelector 
        selectedCurrency={selectedCurrency}
        onCurrencyChange={setSelectedCurrency}
      />

      {/* Purchase Form */}
      <PurchaseForm selectedCurrency={selectedCurrency} />

      {/* Wallet Info */}
      {isConnected && address && (
        <div className="p-4 sm:p-6 bg-gray-50 border-t border-gray-200">
          <h3 className="text-base sm:text-lg font-semibold text-black mb-3">Wallet Information</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Address:</span>
              <span className="font-mono">{address.slice(0, 6)}...{address.slice(-4)}</span>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
