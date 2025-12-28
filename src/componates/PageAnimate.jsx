// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

function PageAnimate({children}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{duration: .5}}
        >
            {children}
        </motion.div>
    );
}

export default PageAnimate;
