import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
// import ChatToggle from "./ChatToggle";
import Logout from "./Logout.jsx";
import Title from "./Title.jsx";
import "./css/style.css";

import imgSmall from "./img/core-img/logo-small.png";
import imgBg from "./img/bg-img/9.png";
import imgBack from "./img/bg-img/wall.png";
import imgMech from "./img/mechanic.png";

import "./css/bootstrap.min.css";
import "./css/style.css";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f1a] via-[#101827] to-[#0a0f1a] text-white overflow-hidden">
      {/* HEADER */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="sticky top-0 z-50 backdrop-blur-md bg-gray-900 border-b border-white/20"
      >
        <div className="container py-3 d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2">
            <img src={imgSmall} alt="logo" className="h-10 w-10 rounded-full" />
            <h4 className="fw-bold text-black mb-0 tracking-wider">
              Quick-Assist
            </h4>
          </div>

          <button
            className="btn btn-outline-light px-3 py-2 rounded-pill neon-border"
            data-bs-toggle="offcanvas"
            data-bs-target="#suhaOffcanvas"
          >
            ☰
          </button>
        </div>
      </motion.header>

      {/* SIDEBAR MENU */}
      <div
        className="offcanvas offcanvas-start text-bg-dark glass-effect"
        id="suhaOffcanvas"
      >
        <button
          className="btn-close btn-close-white ms-auto m-3"
          type="button"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        ></button>
        <div className="offcanvas-body text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <img
              src={imgBg}
              alt="profile"
              className="rounded-circle mb-3 border border-white shadow-lg"
              width="90"
              height="90"
            />
            <h5 className="fw-semibold text-white mb-2">On Road Help</h5>
            <p className="text-muted small">We’re always with you, wherever you go </p>
          </motion.div>

          <ul className="list-unstyled mt-4">
            <li className="mb-3">
              <Link to="/user_register" className="btn btn-neon w-75">
                User Register
              </Link>
            </li>
            <li className="mb-3">
              <Link to="/business_register" className="btn btn-neon w-75">
                Business Register
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="container text-center py-5">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="rounded-4 shadow-2xl overflow-hidden glass-effect"
        >
            <h1 className="display-5 fw-bold mb-3 gradient-heading">
              Your On-Road Rescue Partner
            </h1>

          <img
            src={imgBack}
            className="img-fluid w-100 hero-image"
            alt="background"
          />
          <div className="p-4 position-absolute top-50 start-50 translate-middle text-white">
          </div>
            <p className="lead mt-4 text-dark fw-semibold ">
              24/7 breakdown support with instant service at your location.
            </p>
        </motion.div>
      </section>

      {/* MAIN MENU */}
      <section className="pb-5 mb-4">
        <div className="container text-centerm flex lm:grid-col-3 sm:grid-col-1">
          <motion.h4
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="fw-bold mb-4 text-gradient text-center"
          >
            Main Menu
          </motion.h4>

          <motion.div
            className="d-flex flex align-items-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Link to="/user_login" className="btn btn-neon btn-lg w-50">
              User
            </Link>
            <Link to="/admin_login" className="btn btn-neon btn-lg w-50">
               Admin
            </Link>
            <Link to="/vendor_login" className="btn btn-neon btn-lg w-50">
               Business
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Chat Toggle */}
      <ChatToggle />
    </div>
  );
};

export default Index;