import { AnimatePresence, motion } from "framer-motion"

export const Modal = ({ open, onClose, title, children }) => (
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          className="glass w-full max-w-lg p-5"
          onClick={(e) => e.stopPropagation()}
        >
          <h3 className="mb-4 text-lg font-semibold text-slate-100">{title}</h3>
          {children}
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
)
