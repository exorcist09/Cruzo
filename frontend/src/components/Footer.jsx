import React from 'react';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';

const Footer = () => {
  return (
    <footer className="bg-black  text-white py-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-wrap justify-between">
          <div className="w-full md:w-1/4 mb-6 md:mb-0">
            <h2 className="text-xl font-bold">Gaadi</h2>
            <p className="text-gray-400 text-sm mt-4">
            </p>
          </div>
          <div className="w-full md:w-1/4 mb-6 md:mb-0">
            <ul className="space-y-2">
              <li>Home</li>
              <li>About Us</li>
              <li>Contact Us</li>
            </ul>
          </div>
          <div className="w-full md:w-1/4 mb-6 md:mb-0">
            <ul className="space-y-2">
            <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Partners</li>
            </ul>
          </div>
          <div className="w-full md:w-1/4">
            <ul className="space-y-2">
             
              <li className="flex space-x-4 mt-4">
                <LinkedInIcon className="text-white hover:text-gray-400 cursor-pointer" />
                <GitHubIcon className="text-white hover:text-gray-400 cursor-pointer" />
                <TwitterIcon className="text-white hover:text-gray-400 cursor-pointer" />
                
              </li>
            </ul>
          </div>
        </div>
        <div className="text-center mt-10 text-gray-500 text-sm">
          © {new Date().getFullYear()}-{new Date().getFullYear()+1} All Rights Reserved.
        </div>
      </div>
    </footer>

  );
};

export default Footer;