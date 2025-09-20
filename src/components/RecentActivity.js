import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  ShoppingCart, 
  DollarSign, 
  TrendingUp,
  Clock
} from 'lucide-react';
import './RecentActivity.css';

const activities = [
  {
    id: 1,
    type: 'user',
    title: 'New user registered',
    description: 'John Smith joined the platform',
    time: '2 minutes ago',
    icon: User,
    color: '#3b82f6'
  },
  {
    id: 2,
    type: 'order',
    title: 'New order received',
    description: 'Order #1234 - $299.99',
    time: '5 minutes ago',
    icon: ShoppingCart,
    color: '#f59e0b'
  },
  {
    id: 3,
    type: 'payment',
    title: 'Payment processed',
    description: 'Payment of $1,250 received',
    time: '12 minutes ago',
    icon: DollarSign,
    color: '#10b981'
  },
  {
    id: 4,
    type: 'analytics',
    title: 'Traffic spike detected',
    description: '25% increase in page views',
    time: '1 hour ago',
    icon: TrendingUp,
    color: '#8b5cf6'
  },
  {
    id: 5,
    type: 'user',
    title: 'User milestone reached',
    description: 'Sarah Johnson completed 100 orders',
    time: '2 hours ago',
    icon: User,
    color: '#3b82f6'
  }
];

const RecentActivity = () => {
  return (
    <div className="activity-container">
      <div className="activity-header">
        <h3>Recent Activity</h3>
        <motion.button 
          className="view-all-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          View All
        </motion.button>
      </div>

      <div className="activity-list">
        {activities.map((activity, index) => {
          const Icon = activity.icon;
          
          return (
            <motion.div
              key={activity.id}
              className="activity-item"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                duration: 0.3, 
                delay: index * 0.1,
                type: "spring",
                damping: 25
              }}
              whileHover={{ 
                x: 4,
                transition: { duration: 0.2 }
              }}
            >
              <motion.div 
                className="activity-icon"
                style={{ backgroundColor: activity.color }}
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", damping: 15 }}
              >
                <Icon size={16} />
              </motion.div>
              
              <div className="activity-content">
                <div className="activity-main">
                  <h4 className="activity-title">{activity.title}</h4>
                  <p className="activity-description">{activity.description}</p>
                </div>
                
                <div className="activity-time">
                  <Clock size={12} />
                  <span>{activity.time}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div 
        className="activity-footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="activity-summary">
          <span className="summary-text">
            {activities.length} activities in the last 24 hours
          </span>
        </div>
      </motion.div>
    </div>
  );
};

export default RecentActivity;