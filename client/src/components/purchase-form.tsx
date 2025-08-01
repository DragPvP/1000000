import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useCalculateTokens, useApplyReferralCode, useCreateTransaction } from '@/hooks/use-presale';
import { useAppKitAccount } from '@reown/appkit/react';
import { useToast } from '@/hooks/use-toast';
import { CURRENCIES, type CurrencyId } from '@/lib/constants';

interface PurchaseFormProps {
  selectedCurrency: CurrencyId;
}

export function PurchaseForm({ selectedCurrency }: PurchaseFormProps) {
  const [payAmount, setPayAmount] = useState<string>('');
  const [receiveAmount, setReceiveAmount] = useState<string>('');
  const [referralCode, setReferralCode] = useState<string>('');
  const [appliedReferral, setAppliedReferral] = useState<any>(null);
  
  const { isConnected, address } = useAppKitAccount();
  const { toast } = useToast();
  
  const calculateMutation = useCalculateTokens();
  const applyReferralMutation = useApplyReferralCode();
  const createTransactionMutation = useCreateTransaction();

  const selectedCurrencyInfo = CURRENCIES.find(c => c.id === selectedCurrency);

  useEffect(() => {
    if (payAmount && !isNaN(parseFloat(payAmount)) && parseFloat(payAmount) > 0) {
      const timeoutId = setTimeout(() => {
        calculateMutation.mutate({
          currency: selectedCurrency,
          payAmount: parseFloat(payAmount)
        });
      }, 500); // 500ms debounce
      
      return () => clearTimeout(timeoutId);
    } else {
      setReceiveAmount('');
    }
  }, [payAmount, selectedCurrency]);

  useEffect(() => {
    if (calculateMutation.data) {
      setReceiveAmount(calculateMutation.data.tokenAmount.toFixed(2));
    }
    // Clear receive amount if calculation fails
    if (calculateMutation.error) {
      setReceiveAmount('');
    }
  }, [calculateMutation.data, calculateMutation.error]);

  const handleApplyReferralCode = async () => {
    if (!referralCode.trim()) {
      toast({
        title: "Error",
        description: "Please enter a referral code",
        variant: "destructive"
      });
      return;
    }

    try {
      const result = await applyReferralMutation.mutateAsync({ code: referralCode.trim() });
      setAppliedReferral(result);
      toast({
        title: "Success",
        description: `Referral code applied! ${result.discountPercent}% discount`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Invalid or expired referral code",
        variant: "destructive"
      });
    }
  };

  const handlePurchase = async () => {
    if (!isConnected || !address) {
      toast({
        title: "Error",
        description: "Please connect your wallet first",
        variant: "destructive"
      });
      return;
    }

    if (!payAmount || !receiveAmount) {
      toast({
        title: "Error", 
        description: "Please enter a valid amount",
        variant: "destructive"
      });
      return;
    }

    try {
      await createTransactionMutation.mutateAsync({
        walletAddress: address,
        currency: selectedCurrency,
        payAmount: payAmount,
        receiveAmount: receiveAmount,
        referralCode: appliedReferral?.code || null,
      });

      toast({
        title: "Success",
        description: "Transaction created successfully!",
      });

      // Reset form
      setPayAmount('');
      setReceiveAmount('');
      setReferralCode('');
      setAppliedReferral(null);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create transaction",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Amount Input */}
      <div className="p-4 sm:p-6 bg-white border-b border-gray-200">
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {selectedCurrency} you pay
            </label>
            <div className="relative">
              <Input
                type="number"
                placeholder="1"
                value={payAmount}
                onChange={(e) => setPayAmount(e.target.value)}
                className="input-3d w-full p-3 sm:p-4 border-2 border-gray-200 rounded-xl focus:border-black text-base"
              />
              {selectedCurrencyInfo?.icon.startsWith('/') ? (
                <img 
                  src={selectedCurrencyInfo.icon} 
                  alt={selectedCurrencyInfo.name} 
                  className={`absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 object-contain ${selectedCurrencyInfo.id === 'SOL' ? 'rounded-full' : ''}`}
                />
              ) : (
                <span className={`absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-gray-400 ${selectedCurrencyInfo?.color}`}>
                  {selectedCurrencyInfo?.icon}
                </span>
              )}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              $PEPEWUFF you receive
            </label>
            <div className="relative">
              <Input
                type="number"
                placeholder="173180.51"
                value={receiveAmount}
                readOnly
                className="input-3d w-full p-3 sm:p-4 border-2 border-gray-200 rounded-xl bg-gray-50 text-base"
              />
              <div className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 bg-black rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">P</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Referral Code */}
      <div className="p-4 sm:p-6 bg-white border-b border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Add referral code (optional)
        </label>
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
          <Input
            type="text"
            placeholder="Add referral code (optional)"
            value={referralCode}
            onChange={(e) => setReferralCode(e.target.value)}
            disabled={!!appliedReferral}
            className="input-3d flex-1 p-3 sm:p-4 border-2 border-gray-200 rounded-xl focus:border-black text-base"
          />
          <Button
            onClick={handleApplyReferralCode}
            disabled={applyReferralMutation.isPending || !!appliedReferral}
            className="btn-3d bg-black text-white px-4 sm:px-6 py-3 sm:py-4 rounded-xl font-medium hover:bg-gray-800 text-sm sm:text-base"
          >
            {applyReferralMutation.isPending ? 'Applying...' : 'Apply Code'}
          </Button>
        </div>
        {appliedReferral && (
          <div className="mt-2 text-sm text-green-600">
            ✓ {appliedReferral.discountPercent}% discount applied
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="p-4 sm:p-6 bg-white">
        <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
          <Button
            onClick={handlePurchase}
            disabled={!isConnected || createTransactionMutation.isPending || !payAmount}
            className="btn-3d w-full bg-black text-white py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:bg-gray-800"
          >
            {createTransactionMutation.isPending 
              ? 'Processing...' 
              : isConnected 
                ? 'Buy $PEPEWUFF' 
                : 'Connect Wallet First'
            }
          </Button>
          <Button
            variant="outline"
            className="btn-3d w-full bg-white text-black border-2 border-black py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:bg-gray-50"
          >
            How To Buy
          </Button>
        </div>
        <div className="text-center mt-4 text-sm text-gray-500">
          Powered by <span className="font-semibold">Presale.gg</span>
        </div>
      </div>
    </div>
  );
}
