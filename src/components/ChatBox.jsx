// src/components/ChatBox.jsx
import { motion } from "framer-motion";

const ChatBox = () => {
  return (
    <motion.div
      className="flex flex-col items-center justify-center h-screen bg-gray-100"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="w-[80%] max-w-xl bg-white rounded-2xl shadow-2xl p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Chat Area</h2>
        <p className="text-gray-600">This will be your main chat interface.</p>
      </div>
    </motion.div>
  );
};

export default ChatBox;
