import {
  FaPhoneAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPaperPlane,
} from "react-icons/fa";
import Newsletter from "../Newsletter";

const Footer = () => {
  return (
    <footer className="bg-[#064210] text-white pt-14 w-full mt-20">
      {/* Main Footer */}
      <div className="w-full px-6 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* About Section */}
        <div>
          <h3 className="text-xl font-bold mb-5">About Us</h3>

          <p className="text-gray-300 text-sm leading-relaxed mb-6">
            EasyMart is your trusted online shopping platform providing quality
            products at affordable prices.
          </p>

          <div className="flex items-center gap-4 group">
            <div className="text-4xl text-green-400 group-hover:scale-110 transition">
              <FaPhoneAlt />
            </div>

            <div>
              <p className="text-xs text-gray-400 uppercase font-bold">
                Call Us 24/7
              </p>
              <p className="text-2xl font-black text-green-500">(1900) 5000</p>
            </div>
          </div>
        </div>

        {/* Location */}
        <div>
          <h3 className="text-xl font-bold mb-5">Store Location</h3>

          <div className="space-y-3 text-sm text-gray-300">
            <p>
              <span className="font-bold text-white">Office:</span> 12 Fake
              Street, New York
            </p>

            <p>
              <span className="font-bold text-white">Mail:</span>{" "}
              support@easymart.com
            </p>

            <div className="mt-5 space-y-2">
              <p>
                <span className="font-bold text-white">Monday - Friday:</span>{" "}
                8am - 4pm
              </p>

              <p>
                <span className="font-bold text-white">Saturday:</span> 9am -
                5pm
              </p>
            </div>
          </div>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="text-xl font-bold mb-5">Useful Links</h3>

          <ul className="space-y-3 text-sm text-gray-300">
            <li className="hover:text-green-400 transition">About</li>

            <li className="hover:text-green-400 transition">Contact</li>

            <li className="hover:text-green-400 transition">My Account</li>

            <li className="hover:text-green-400 transition">Return Policy</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xl font-bold mb-5">Newsletter</h3>
          <Newsletter></Newsletter>

          {/* Social Icons */}
          <div className="flex gap-4">
            <SocialIcon icon={<FaFacebookF />} />
            <SocialIcon icon={<FaTwitter />} />
            <SocialIcon icon={<FaInstagram />} />
            <SocialIcon icon={<FaLinkedinIn />} />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-[#05360d] py-5 w-full">
        <div className="w-full px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            Copyright © 2024{" "}
            <span className="text-white font-medium">EasyMart</span>
          </p>

          <div className="flex gap-3 opacity-80 grayscale hover:grayscale-0 transition">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg"
              alt="Visa"
              className="h-6"
            />

            <img
              src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
              alt="Mastercard"
              className="h-6"
            />

            <img
              src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
              alt="PayPal"
              className="h-6"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

/* Social Icon Component */
const SocialIcon = ({ icon }) => {
  return (
    <div className="bg-[#0b5c18] hover:bg-green-500 w-9 h-9 rounded flex items-center justify-center cursor-pointer transition">
      {icon}
    </div>
  );
};

export default Footer;
