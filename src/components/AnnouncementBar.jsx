import { motion } from "framer-motion";

function AnnouncementBar() {
  return (
    <div className="relative z-20 w-full overflow-hidden bg-gradient-to-r from-[#0b1d3a] via-[#0e2a5a] to-[#0b1d3a]">
      <motion.div
        className="inline-block whitespace-nowrap px-6 py-2 text-base font-medium text-white"
        animate={{ x: ["100%", "-120%"] }}
        transition={{
          repeat: Infinity,
          duration: 18,   // ⬅️ slow speed
          ease: "linear",
        }}
      >
        Health insurance just got 18% cheaper – no GST applicable!
      </motion.div>
    </div>
  );
}

export default AnnouncementBar;
