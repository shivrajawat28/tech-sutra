import { useState, type FormEvent } from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CallModal = ({ isOpen, onClose }: CallModalProps) => {
  const [booked, setBooked] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState('Tomorrow, 3:00 PM IST');
  const [callData, setCallData] = useState({
    name: '',
    email: ''
  });

  if (!isOpen) return null;

  const handleBooking = (e: FormEvent) => {
    e.preventDefault();
    if (!callData.name || !callData.email) return;

    setBooked(true);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.5 }
    });
  };

  const slots = [
    'Tomorrow, 3:00 PM IST',
    'Tomorrow, 6:00 PM IST',
    'Friday, 4:00 PM IST',
    'Friday, 7:30 PM IST'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="bg-zinc-900 border border-zinc-700/80 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {booked ? (
          <div className="text-center py-8">
            <div className="w-14 h-14 rounded-full bg-emeraldAccent-500/10 border border-emeraldAccent-500/30 text-emeraldAccent-400 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Discovery Call Confirmed!
            </h3>
            <p className="text-xs font-mono text-zinc-400 max-w-sm mx-auto mb-6">
              Calendar invite and Google Meet link sent to{' '}
              <span className="text-electric-400">{callData.email}</span> for{' '}
              <span className="text-white font-medium">{selectedSlot}</span>.
            </p>
            <button
              onClick={() => {
                setBooked(false);
                onClose();
              }}
              className="px-6 py-2.5 rounded-xl bg-zinc-800 text-xs font-mono uppercase tracking-wider text-zinc-200 hover:text-white transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="badge-tech text-electric-400 bg-electric-950/60 border border-electric-900 px-2.5 py-0.5 rounded">
                20-MIN DISCOVERY CALL
              </span>
              <span className="text-xs font-mono text-zinc-500">Google Meet</span>
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">
              Book Architecture Scope
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-6 font-sans">
              Connect directly with Shiv Rajawat to review technical viability, system design choices, and delivery timelines.
            </p>

            <form onSubmit={handleBooking} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jordan Smith"
                  value={callData.name}
                  onChange={(e) => setCallData({ ...callData, name: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-electric-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1.5">
                  Email for Calendar Invite
                </label>
                <input
                  type="email"
                  required
                  placeholder="jordan@company.com"
                  value={callData.email}
                  onChange={(e) => setCallData({ ...callData, email: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-electric-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1.5">
                  Select Time Slot
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {slots.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedSlot(s)}
                      className={`p-2.5 rounded-lg text-xs font-mono text-left border transition-all ${
                        selectedSlot === s
                          ? 'bg-electric-950/80 border-electric-500 text-electric-300 font-semibold'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 px-4 rounded-xl bg-electric-500 hover:bg-electric-400 text-zinc-950 font-bold text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-2"
              >
                <span>Confirm Call Reservation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
