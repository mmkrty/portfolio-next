import LinkButton from "../linkButton/linkButton";
import React from "react";

import { motion } from "framer-motion";
import { fadeInBottomVariant } from "../../framer_variants/variants";

function Hero({ firstname, lastname, headerline }) {
  return (
    <motion.section
      variants={fadeInBottomVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      id="#"
      className="min-h-screen max-w-5xl my-0 mx-auto flex justify-center items-center"
    >
      <div className="mx-6 xs:mx-14">
        <p className="font-fira mb-5">Hi, this is</p>
        <h1 className="text-6xl font-black mb-2  text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-white">
          {firstname}, {lastname}
        </h1>
        <h2 className="text-5xl font-medium mb-6">
          {headerline}
        </h2>
        <div>
          <LinkButton
            href="https://drive.google.com/file/d/1iMJzZM6w9iVe0ukuEdX4SGJB2upADkWm/view?usp=sharing"
            content="Download My CV"
          />
        </div>
      </div>
    </motion.section>
  );
}

export default Hero;
