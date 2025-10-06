// // src/components/SplashScreen.jsx
// import { motion, AnimatePresence } from "framer-motion";
// import { useEffect, useState } from "react";

// const SplashScreen = ({ onFinish }) => {
//   const [show, setShow] = useState(true);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setShow(false);
//       onFinish(); // notify parent that splash is done
//     }, 4000); // slightly longer for smoother dissolve

//     return () => clearTimeout(timer);
//   }, [onFinish]);

//   return (
//     <AnimatePresence>
//       {show && (
//         <motion.div
//           className="fixed inset-0 bg-black flex items-center justify-center z-50"
//           initial={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 1 }}
//         >
//           <motion.h1
//             className="text-white text-6xl font-extrabold tracking-wide"
//             initial={{ opacity: 0, filter: "blur(8px)" }}
//             animate={{
//               opacity: [0, 1, 1, 0],
//               filter: ["blur(8px)", "blur(0px)", "blur(0px)", "blur(20px)"],
//             }}
//             transition={{
//               duration: 3.5,
//               ease: "easeInOut",
//               times: [0, 0.3, 0.7, 1],
//             }}
//           >
//             scripter.ai
//           </motion.h1>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// };

// export default SplashScreen;


import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const SplashScreen = ({ onFinish }) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      onFinish(); // notify parent that splash is done
    }, 4000); // slightly longer for smoother dissolve

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 bg-black flex items-center justify-center z-50"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="text-white text-6xl font-extrabold tracking-wide"
            initial={{ opacity: 0, filter: "blur(8px)" }}
            animate={{
              opacity: [0, 1, 1, 0],
              filter: ["blur(8px)", "blur(0px)", "blur(0px)", "blur(20px)"],
            }}
            transition={{
              duration: 3.5,
              ease: "easeInOut",
              times: [0, 0.3, 0.7, 1],
            }}
          >
            scripter.ai
          </motion.h1>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;