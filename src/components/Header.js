import React from 'react';
import { motion } from 'framer-motion';
import { Menu, Search, Bell, User } from 'lucide-react';
import './Header.css';

const Header = ({ onMenuClick, sidebarOpen }) => {
  return (
    <motion.header 
      className="header"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="header-left">
        <button 
          className="menu-btn"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>
        
        <div className="search-container">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="search-input"
          />
        </div>
      </div>

      <div className="header-right">
        <motion.button 
          className="notification-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Bell size={20} />
          <span className="notification-badge">3</span>
        </motion.button>

        <motion.div 
          className="user-menu"
          whileHover={{ scale: 1.02 }}
        >
          <div className="user-avatar">
            <User size={18} />
          </div>
          <div className="user-details">
            <span className="user-name">John Doe</span>
            <span className="user-status">Online</span>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;