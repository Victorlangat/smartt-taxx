import React from 'react';
import Card from '../common/Card';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../common/Icons';
import '../../styles/pages/dashboard.css';

const QuickActions = () => {
  const navigate = useNavigate();
  
  const actions = [
    {
      title: 'Vehicle Lookup',
      description: 'Find CRSP data for any vehicle model',
      icon: 'search',
      color: '#4caf50',
      action: () => navigate('/vehicle-lookup')
    },
    {
      title: 'Tax Calculator',
      description: 'Calculate comprehensive import duties',
      icon: 'calculate',
      color: '#2196f3',
      action: () => navigate('/tax-calculator')
    },
    {
      title: 'My CRSP',
      description: 'Upload latest CRSP data (Admin only)',
      icon: 'description',
      color: '#f44336',
      action: () => navigate('/my-crsp'),
      admin: true
    }
  ];

  return (
    <Card title="Quick Actions" icon={<Icon name="dashboard" />} padding>
      <div className="quick-actions-grid">
        {actions.map((action, index) => (
          <div 
            key={index} 
            className="quick-action-card"
            onClick={action.action}
            style={{ borderLeftColor: action.color }}
          >
            <div className="action-icon" style={{ backgroundColor: action.color }}>
              <Icon name={action.icon} color="white" />
            </div>
            <div className="action-content">
              <h4 className="action-title">{action.title}</h4>
              <p className="action-description">{action.description}</p>
            </div>
            {action.admin && (
              <div className="action-badge">Admin</div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
};

export default QuickActions;
