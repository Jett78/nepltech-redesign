import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  usePricingFormActions,
  usePricingFormState,
} from "@/context/pricingFormContext";
import { AnimatePresence, motion, Variants } from "framer-motion";
import { useEffect } from "react";

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: 20,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.25,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 20,
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 1, 1],
    },
  },
};

const PricingForm = () => {
  const isOpen = usePricingFormState();
  const setPricingFormState = usePricingFormActions();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 backdrop-blur-md "
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={() => setPricingFormState(false)}
        >
          <motion.div
            className="bg-white rounded-lg p-6 w-full max-w-md"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Form content */}
            <form>
              <div className="space-y-2 mb-4">
                <Label className="font-bold">Email*</Label>
                <Input type="email" placeholder="example@gmail.com" required />
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Phone*</Label>
                <Input type="text" placeholder="+977 **********" required />
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <Button
                  variant="outline"
                  className="cursor-pointer border rounded"
                  onClick={() => setPricingFormState(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="ghost"
                  className="cursor-pointer bg-black text-white rounded"
                >
                  Submit
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PricingForm;
