import React from 'react';
import { Alert, Button, Space, Typography } from 'antd';
import { ReloadOutlined, BugOutlined } from '@ant-design/icons';

const { Text } = Typography;

interface ErrorDisplayProps {
  error: Error;
  onRetry?: () => void;
  onReport?: () => void;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ error, onRetry, onReport }) => {
  const isTimeError = error.message.includes('Invalid time value') || 
                     error.message.includes('RangeError');

  return (
    <Alert
      message={
        <Space>
          <BugOutlined />
          <span>应用出现错误</span>
        </Space>
      }
      description={
        <div>
          <p>抱歉，应用遇到了一个错误。请尝试刷新页面或联系技术支持。</p>
          
          {isTimeError && (
            <Alert
              message="时间处理错误"
              description="检测到时间值处理错误，这通常是由于数据格式问题导致的。"
              type="warning"
              showIcon
              style={{ marginBottom: '10px' }}
            />
          )}
          
          <details style={{ marginTop: '10px', marginBottom: '10px' }}>
            <summary>错误详情</summary>
            <div style={{ 
              backgroundColor: '#f5f5f5', 
              padding: '10px', 
              borderRadius: '4px',
              marginTop: '5px',
              fontSize: '12px',
              fontFamily: 'monospace'
            }}>
              <Text type="danger">{error.name}: {error.message}</Text>
              {error.stack && (
                <pre style={{ 
                  marginTop: '5px', 
                  fontSize: '11px', 
                  color: '#666',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word'
                }}>
                  {error.stack}
                </pre>
              )}
            </div>
          </details>
          
          <Space>
            {onRetry && (
              <Button 
                type="primary" 
                icon={<ReloadOutlined />}
                onClick={onRetry}
              >
                重试
              </Button>
            )}
            {onReport && (
              <Button 
                icon={<BugOutlined />}
                onClick={onReport}
              >
                报告问题
              </Button>
            )}
            <Button 
              onClick={() => window.location.reload()}
            >
              刷新页面
            </Button>
          </Space>
        </div>
      }
      type="error"
      showIcon
      style={{ margin: '20px' }}
    />
  );
};

export default ErrorDisplay;