import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { RefreshCw, ShieldCheck } from 'lucide-react';

export default function OnlinePaymentSync() {
  const { importOnlineData } = useFinance();
  const [loading, setLoading] = useState(false);
  const [synced, setSynced] = useState(false);

  const handleSync = async () => {
    const confirm = window.confirm("Do you grant permission to access your online payment history to import data?");
    if(confirm) {
      setLoading(true);
      await new Promise(r => setTimeout(r, 1500));
      importOnlineData();
      setLoading(false);
      setSynced(true);
    }
  };

  return (
    <Card className="bg-gradient-to-br from-teal-900 to-emerald-900 text-white border-0 mt-6 shadow-2xl mb-12">
      <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white/10 rounded-full shadow-inner">
            <ShieldCheck className="w-8 h-8 text-teal-300" />
          </div>
          <div>
            <h3 className="text-lg font-bold">Bank & UPI Sync Integration</h3>
            <p className="text-sm text-teal-100/80 max-w-md mt-1">Import your online payment history. We explicitly ask for permission before accessing your external financial data.</p>
          </div>
        </div>
        <Button 
          variant="primary" 
          className="whitespace-nowrap shadow-teal-500/50"
          onClick={handleSync}
          disabled={loading || synced}
        >
          {loading ? <RefreshCw className="w-4 h-4 animate-spin mr-2" /> : null}
          {synced ? 'Data Synchronized' : 'Authorize & Fetch Data'}
        </Button>
      </CardContent>
    </Card>
  )
}
