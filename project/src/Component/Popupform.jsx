import { X } from "lucide-react";

export default function Popupform({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 overflow-y-auto">
      
      {/* Wrapper */}
      <div className="min-h-screen flex items-start justify-center pt-32 pb-10 px-4">

        {/* Modal */}
        <div className="w-full max-w-lg bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 relative shadow-[0_0_40px_rgba(124,58,237,0.15)]">

          {/* CLOSE */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 text-gray-400 hover:text-white"
          >
            <X size={18} />
          </button>

          {/* HEADER */}
          <h2 className="text-xl font-semibold text-white mb-1">
            Book a call
          </h2>

          <p className="text-gray-400 text-xs mb-5 leading-relaxed">
            Two questions, one call. We'll have your verified list ready before you hang up.
          </p>

          {/* FORM SCROLL AREA */}
          <div className="space-y-3 max-h-[75vh] overflow-y-auto pr-1">

            <Input label="Full Name" placeholder="Jane Smith" />
            <Input label="Work Email" placeholder="jane@company.com" />
            <Input label="Company" placeholder="Acme Corp" />

            {/* SELECT */}
            <div>
              <label className="text-[11px] text-gray-400 uppercase tracking-wide mb-1 block">
                Plan Interested In
              </label>
              <select className="w-full px-3 py-2 text-sm rounded-lg bg-white/10 border border-white/10 text-white outline-none focus:border-purple-500">
                <option>Select a plan</option>
                <option>Starter — 3,000 leads · ₹1,06,200</option>

<option>Growth — 5,000 leads · ₹1,77,000</option>

<option>Advanced — 7,000 leads · ₹2,47,800</option>

<option>Pro — 10,000 leads · ₹3,54,000</option>

<option>Scale — 15,000 leads · ₹5,31,000</option>

<option>Enterprise — 20,000 leads · ₹7,08,000</option>

<option>Custom — 20,000+ leads</option>

<option>Not sure yet</option>
              </select>
            </div>

            <Input label="Target Roles" placeholder="e.g. CFO, CIO, HR Head" />

            {/* TEXTAREA */}
            <div>
              <label className="text-[11px] text-gray-400 uppercase tracking-wide mb-1 block">
                Anything Else?
              </label>
              <textarea
                rows="3"
                placeholder="Industry, geography, ideal list size..."
                className="w-full px-3 py-2 text-sm rounded-lg bg-white/10 border border-white/10 text-white outline-none focus:border-purple-500"
              />
            </div>

            {/* BUTTONS */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={onClose}
                className="px-4 py-2 text-sm rounded-lg border border-white/10 text-gray-400 hover:bg-white/10"
              >
                Cancel
              </button>

              <button className="flex-1 py-2 text-sm rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white">
                Submit request
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

/* INPUT COMPONENT */
function Input({ label, placeholder }) {
  return (
    <div>
      <label className="text-[11px] text-gray-400 uppercase tracking-wide mb-1 block">
        {label}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full px-3 py-2 text-sm rounded-lg bg-white/10 border border-white/10 text-white placeholder-gray-400 outline-none focus:border-purple-500"
      />
    </div>
  );
}