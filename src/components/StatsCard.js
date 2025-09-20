import React from 'react';
import { motion } from 'framer-motion';
import { 
  DollarSign, 
  Users, 
  ShoppingCart, 
  Target,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import './StatsCard.css';

const iconMap = {
  dollar: DollarSign,
  users: Users,
  shopping: ShoppingCart,
  target: Target
};

const StatsCard = ({ title, value, change, trend, icon, index }) => {
  const Icon = iconMap[icon];
  const TrendIcon = trend === 'up' ? TrendingUp : TrendingDown;
  
  return (
    <motion.div 
      className="stats-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        type: "spring",
        damping: 25,
        stiffness: 200
      }}
      whileHover={{ 
        y: -4,
        transition: { duration: 0.2 }
      }}
    >
      <div className="card-header">
        <div className="card-title">{title}</div>
        <motion.div 
          className={`card-icon ${icon}`}
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: "spring", damping: 15 }}
        >
          <Icon size={20} />
        </motion.div>
      </div>
      
      <div className="card-content">
        <motion.div 
          className="card-value"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: index * 0.1 + 0.2 }}
        >
          {value}
        </motion.div>
        
        <motion.div 
          className={`card-change ${trend}`}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 + 0.3 }}
        >
          <TrendIcon size={14} />
          <span>{change}</span>
        </motion.div>
      </div>
      
      <motion.div 
        className="card-progress"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ 
          delay: index * 0.1 + 0.4,
          duration: 0.8,
          ease: "easeOut"
        }}
      >
        <div className={`progress-bar ${trend}`}></div>
      </motion.div>
    </motion.div>
  );
};

export default StatsCard;