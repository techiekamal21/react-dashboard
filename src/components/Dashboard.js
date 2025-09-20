import React from 'react';
import { motion } from 'framer-motion';
import StatsCard from './StatsCard';
import Chart from './Chart';
import RecentActivity from './RecentActivity';
import './Dashboard.css';

const Dashboard = () => {
  const statsData = [
    {
      title: 'Total Revenue',
      value: '$45,231',
      change: '+20.1%',
      trend: 'up',
      icon: 'dollar'
    },
    {
      title: 'Active Users',
      value: '2,345',
      change: '+15.3%',
      trend: 'up',
      icon: 'users'
    },
    {
      title: 'Orders',
      value: '1,234',
      change: '-2.4%',
      trend: 'down',
      icon: 'shopping'
    },
    {
      title: 'Conversion Rate',
      value: '3.24%',
      change: '+5.2%',
      trend: 'up',
      icon: 'target'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <motion.div 
      className="dashboard"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="dashboard-header" variants={itemVariants}>
        <h1>Dashboard Overview</h1>
        <p>Welcome back! Here's what's happening with your business today.</p>
      </motion.div>

      <motion.div className="stats-grid" variants={itemVariants}>
        {statsData.map((stat, index) => (
          <StatsCard key={index} {...stat} index={index} />
        ))}
      </motion.div>

      <div className="dashboard-content">
        <motion.div className="chart-section" variants={itemVariants}>
          <Chart />
        </motion.div>

        <motion.div className="activity-section" variants={itemVariants}>
          <RecentActivity />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;