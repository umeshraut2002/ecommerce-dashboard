import { motion } from "framer-motion"
import { cn } from "../../utils/cn"

export const Card = ({ className, children }) => (
  <motion.div
    whileHover={{ y: -3 }}
    transition={{ duration: 0.2 }}
    className={cn("glass p-5", className)}
  >
    {children}
  </motion.div>
)
