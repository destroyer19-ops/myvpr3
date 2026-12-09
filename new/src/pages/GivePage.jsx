import React, { useState } from 'react';
import { Landmark, Smartphone, UploadCloud, CheckCircle2, Gift } from 'lucide-react';
import { Alert } from '../components/ui/FormElements';

export default function GivePage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const formData = new FormData(e.target);
      const res = await fetch('/api/offerings', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setError(data.message || 'Failed to submit offering.');
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred. Please try again.');
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#f5b942]/15 border border-[#f5b942]/30 text-[#f5b942] mb-4">
          <Gift className="w-6 h-6" />
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-gray-950 dark:text-white tracking-tight mb-3">
          Give Offerings &amp; Partnership
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
          Your generous partnership helps us take the gospel and worship to the ends of the earth. Thank you for standing with us.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Payment Details */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white dark:bg-[#11162b] rounded-3xl p-6 sm:p-8 border border-gray-200 dark:border-white/[0.08]">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-11 h-11 rounded-xl bg-[#7c5cff]/15 text-[#7c5cff] flex items-center justify-center">
                <Landmark className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display font-bold text-xl text-gray-950 dark:text-white">Bank Transfer</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Direct deposit or internet banking</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-gray-50 dark:bg-white/[0.04] rounded-2xl p-4 border border-gray-200/70 dark:border-white/[0.08]">
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mb-0.5">Account Number</p>
                <p className="text-2xl font-bold text-gray-950 dark:text-white font-mono tracking-wider tabular-nums">1000316347</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 dark:bg-white/[0.04] rounded-2xl p-4 border border-gray-200/70 dark:border-white/[0.08]">
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mb-0.5">Bank</p>
                  <p className="font-bold text-sm text-gray-900 dark:text-white">Parallex Bank</p>
                </div>
                <div className="bg-gray-50 dark:bg-white/[0.04] rounded-2xl p-4 border border-gray-200/70 dark:border-white/[0.08]">
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mb-0.5">Account Name</p>
                  <p className="font-bold text-sm text-gray-900 dark:text-white line-clamp-1">LMAM - Music App</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#d99b1e] to-[#f5b942] rounded-3xl p-6 sm:p-8 text-[#070913] shadow-xl">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-11 h-11 rounded-xl bg-[#070913]/15 flex items-center justify-center">
                <Smartphone className="w-5 h-5 text-[#070913]" />
              </div>
              <div>
                <h2 className="font-display font-bold text-xl">Espees Transfer</h2>
                <p className="text-[#070913]/80 text-xs font-medium">Send instantly via KingsPay</p>
              </div>
            </div>

            <div className="bg-[#070913]/10 rounded-2xl p-5 border border-[#070913]/15 text-center">
              <p className="text-[11px] font-bold uppercase tracking-wider mb-1 opacity-80">Merchant Code</p>
              <p className="text-4xl font-black tracking-widest font-mono">LMM01</p>
            </div>
          </div>
        </div>

        {/* Right Column: Upload Form */}
        <div className="lg:col-span-7">
          <div className="bg-white dark:bg-[#11162b] rounded-3xl p-6 sm:p-10 border border-gray-200 dark:border-white/[0.08]">
            {!submitted ? (
              <>
                <div className="mb-6">
                  <h2 className="font-display font-bold text-2xl text-gray-950 dark:text-white mb-1">
                    Upload Proof of Payment
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Once your transfer is complete, submit your details here to confirm your record.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && <Alert type="error">{error}</Alert>}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5" htmlFor="name">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.05] text-gray-900 dark:text-white text-sm outline-none focus:border-[#f5b942] transition-all"
                        placeholder="E.g. Sister Grace"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5" htmlFor="amount">Amount Given (₦ or Espees)</label>
                      <input
                        type="number"
                        id="amount"
                        name="amount"
                        required
                        min="1"
                        step="any"
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.05] text-gray-900 dark:text-white text-sm outline-none focus:border-[#f5b942] transition-all"
                        placeholder="5000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Receipt / Screenshot</label>
                    <div className="mt-1 flex justify-center px-6 pt-6 pb-7 border-2 border-dashed border-gray-200 dark:border-white/15 rounded-2xl hover:border-[#f5b942]/60 transition-colors cursor-pointer group relative">
                      <input id="proof" name="proof" type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" required accept="image/*,.pdf" />
                      <div className="space-y-1.5 text-center pointer-events-none">
                        <UploadCloud className="mx-auto h-10 w-10 text-slate-400 group-hover:text-[#f5b942] transition-colors" />
                        <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                          <span className="font-bold text-[#5b3ee4] dark:text-[#f5b942]">Upload a receipt</span> or drag and drop
                        </div>
                        <p className="text-[11px] text-slate-400">PNG, JPG, PDF up to 5MB</p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-full bg-[#f5b942] hover:bg-[#ffd166] text-[#070913] font-bold text-sm transition-all shadow-lg shadow-amber-500/20 active:scale-95 cursor-pointer"
                  >
                    Submit Record
                  </button>
                </form>
              </>
            ) : (
              <div className="py-12 text-center">
                <div className="w-16 h-16 bg-emerald-500/15 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                </div>
                <h2 className="font-display text-3xl font-bold text-gray-950 dark:text-white mb-2">Thank You!</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-6 leading-relaxed">
                  Your offering record has been submitted successfully. God bless you abundantly for your partnership!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-gray-100 dark:bg-white/[0.08] text-gray-700 dark:text-white text-sm font-semibold hover:bg-white/[0.15] transition-colors cursor-pointer"
                >
                  Submit Another Record
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
