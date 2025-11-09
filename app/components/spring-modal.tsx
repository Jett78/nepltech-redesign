import { Icon } from "@iconify/react/dist/iconify.js";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

interface SpringModalProps {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
}

const SpringModal: React.FC<SpringModalProps> = ({ isOpen, setIsOpen }) => {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setIsOpen(false);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [isOpen, setIsOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="bg-slate-900/20 backdrop-blur p-8 fixed inset-0 z-50 grid place-items-center cursor-pointer"
        >
          <motion.div
            initial={{ scale: 0.8, rotate: "12.5deg", opacity: 0 }}
            animate={{ scale: 1, rotate: "0deg", opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-lg w-full max-w-md shadow-xl cursor-default relative overflow-hidden"
          >
            <Icon
              icon="line-md:check-all"
              className="text-white/10 rotate-12 text-[250px] absolute z-0 -top-24 -left-24"
            />
            <div className="relative z-10 space-y-4">
              <div className="bg-white w-16 h-16 mb-2 rounded-full text-3xl text-indigo-600 grid place-items-center mx-auto">
                <Icon icon="line-md:check-all" width="24" height="24" />
              </div>
              <h3 className=" md:text-2xl text-xl font-bold text-center mb-2">
                Form Submitted Successfully
              </h3>
              <p className="text-center text-sm">
                Thank you for your message. We will get back to you soon.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SpringModal;
