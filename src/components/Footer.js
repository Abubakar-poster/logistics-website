import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 p-4 text-center">
      <p>© {new Date().getFullYear()} NaijaLogistics. All Rights Reserved.</p>
      <p className="text-sm mt-1">Developed by Abubakar Poster Digital Services</p>
    </footer>
  );
};

export default Footer;