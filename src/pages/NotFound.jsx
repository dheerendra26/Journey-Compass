import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const NotFound = () => {
  return (
    <div className="w-100 flex-grow-1 d-flex align-items-center justify-content-center px-3 py-5 text-white">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="mb-3"
          animate={{ rotate: [0, -8, 8, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <span style={{ fontSize: "clamp(5rem, 15vw, 9rem)" }}>🧭</span>
        </motion.div>

        <p className="text-uppercase fw-semibold mb-2 text-info">
          Lost your way?
        </p>

        <h1
          className="fw-bold mb-2"
          style={{ fontSize: "clamp(4rem, 12vw, 7rem)" }}
        >
          404
        </h1>

        <h2 className="fw-bold mb-3 text-white">This path doesn't exist.</h2>

        <p
          className="text-white-50 mx-auto mb-4"
          style={{ maxWidth: "450px", lineHeight: 1.7 }}
        >
          Looks like you've wandered off the map. The page you're looking for
          may have moved, been removed, or never existed.
        </p>

        <div className="d-flex flex-wrap justify-content-center gap-3">
          <Link to="/" className="btn btn-primary px-4 py-2 fw-semibold">
            Back to Home
          </Link>

          <Link
            to="/blogs"
            className="btn btn-outline-light px-4 py-2 fw-semibold"
          >
            Explore Blogs
          </Link>
        </div>

        <p className="mt-5 mb-0 small text-white-50">
          Every great journey starts with finding the right path.
        </p>
      </motion.div>
    </div>
  );
};

export default NotFound;
