import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTruck, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import {
  faTwitter,
  faInstagram,
  faLinkedin,
  faGithub,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";

function Footer() {
  return (
    <footer className="bg-violet-700 text-white py-8 px-6 md:px-16 font-[Poppins] mt-30">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Left Section */}
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 mb-2">
            <FontAwesomeIcon icon={faTruck} /> Daily cart
          </h3>
          <p className="text-sm leading-relaxed">
            Designed and built with all the love in the world by
            the Luminar team with the help of our contributors.
          </p>
          <p className="text-sm mt-2">
            Code licensed Luminar, docs CC BY 3.0. <br />
            Currently v5.3.2.
          </p>
        </div>

        {/* Links Section */}
        <div>
          <h3 className="text-lg font-bold mb-2">Links</h3>
          <ul className="space-y-1 text-sm">
            <li><a href="#" className="hover:underline">Home Page</a></li>
            <li><a href="#" className="hover:underline">Wishlist Page</a></li>
            <li><a href="#" className="hover:underline">Cart Page</a></li>
          </ul>
        </div>

        {/* Guides Section */}
        <div>
          <h3 className="text-lg font-bold mb-2">Guides</h3>
          <ul className="space-y-1 text-sm">
            <li><a href="#" className="hover:underline">React</a></li>
            <li><a href="#" className="hover:underline">React Bootstrap</a></li>
            <li><a href="#" className="hover:underline">React Router</a></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="text-lg font-bold mb-2">Contact Us</h3>
          <div className="flex items-center bg-purple-700 rounded-md px-2 py-1">
            <input
              type="email"
              placeholder="Enter your email here"
              className="bg-transparent outline-none text-sm flex-grow px-2 placeholder-gray-200"
            />
            <FontAwesomeIcon icon={faArrowRight} />
          </div>
          <div className="flex gap-4 mt-4 text-lg">
            <FontAwesomeIcon icon={faTwitter} className="hover:text-gray-300 cursor-pointer" />
            <FontAwesomeIcon icon={faInstagram} className="hover:text-gray-300 cursor-pointer" />
            <FontAwesomeIcon icon={faLinkedin} className="hover:text-gray-300 cursor-pointer" />
            <FontAwesomeIcon icon={faGithub} className="hover:text-gray-300 cursor-pointer" />
            <FontAwesomeIcon icon={faFacebook} className="hover:text-gray-300 cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-8 pt-4 text-center text-sm">
        Copyright © May 2025 Batch, Daily Cart. Built with React Redux.
      </div>
    </footer>
  );
}

export default Footer;
