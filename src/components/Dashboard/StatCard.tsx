import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  LinearProgress,
} from '@mui/material';
import { SvgIconComponent } from '@mui/icons-material';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: SvgIconComponent;
  change?: string;
  changeType?: 'increase' | 'decrease';
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  progress?: number;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon: Icon,
  change,
  changeType,
  color = 'primary',
  progress,
}) => {
  return (
    <Card 
      elevation={0}
      sx={{ 
        height: '100%',
        border: '1px solid',
        borderColor: 'grey.200',
        borderRadius: 3,
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
          transform: 'translateY(-2px)',
          borderColor: `${color}.main`,
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
          <Box>
            <Typography 
              color="text.secondary" 
              variant="body2" 
              fontWeight={500}
              sx={{ mb: 1 }}
            >
              {title}
            </Typography>
            <Typography 
              variant="h4" 
              component="div" 
              fontWeight="bold" 
              color="text.primary"
              sx={{ mb: 1 }}
            >
              {value}
            </Typography>
          </Box>
          
          <Avatar 
            sx={{ 
              bgcolor: `${color}.main`,
              width: 60, 
              height: 60,
              boxShadow: `0 4px 14px 0 rgba(0,0,0,0.15)`
            }}
          >
            <Icon sx={{ fontSize: 30 }} />
          </Avatar>
        </Box>
        
        {progress !== undefined && (
          <Box sx={{ mb: 2 }}>
            <LinearProgress 
              variant="determinate" 
              value={progress} 
              color={color}
              sx={{ 
                height: 6, 
                borderRadius: 3,
                bgcolor: 'grey.200'
              }} 
            />
          </Box>
        )}
        
        {change && (
          <Typography 
            variant="body2" 
            color={changeType === 'increase' ? 'success.main' : 'error.main'}
            fontWeight={500}
            sx={{ 
              display: 'flex', 
              alignItems: 'center',
              '&:before': {
                content: changeType === 'increase' ? '"↗"' : '"↘"',
                marginRight: 0.5,
                fontSize: '1rem'
              }
            }}
          >
            {change}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default StatCard;