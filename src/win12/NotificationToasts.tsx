import { motion, AnimatePresence } from "framer-motion";
import { useWindowManager } from "./WindowManagerContext";

export function NotificationToasts() {
  const { toasts, removeToast } = useWindowManager();

  return (
    <div className="fixed bottom-20 right-6 z-[9999] flex flex-col gap-2 max-w-[320px] pointer-events-none select-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 80, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85, x: 50, transition: { duration: 0.2 } }}
            transition={{ type: "spring", damping: 20, stiffness: 220 }}
            onClick={() => removeToast(toast.id)}
            className="pointer-events-auto cursor-pointer p-4 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(15,22,40,0.8)] text-slate-100 shadow-2xl backdrop-blur-xl flex items-start gap-3 hover:bg-[rgba(15,22,40,0.9)] hover:border-[rgba(79,142,247,0.3)] transition-colors"
          >
            {/* Icon */}
            <span className="text-lg flex items-center justify-center shrink-0">
              {toast.icon}
            </span>

            {/* Message */}
            <div className="flex-1 flex flex-col">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-medium">
                System Alert
              </span>
              <p className="text-xs text-slate-200 mt-1 leading-relaxed font-sans">
                {toast.message}
              </p>
            </div>

            {/* Close button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeToast(toast.id);
              }}
              className="text-[10px] text-slate-500 hover:text-slate-200"
            >
              ✕
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default NotificationToasts;
