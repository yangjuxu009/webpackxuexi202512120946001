// 仪表盘页面 - 展示 Ant Design Pro 组件
import React from 'react';
import { Card, Row, Col, Statistic, Progress, Table, Tag } from 'antd';
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  UserOutlined,
  ShoppingCartOutlined,
  DollarOutlined
} from '@ant-design/icons';
import { ProCard } from '@ant-design/pro-components';

// 导入 Sass 样式
import './Dashboard.scss';

// 表格数据类型定义
interface TableDataType {
  key: string;
  product: string;
  sales: number;
  revenue: number;
  status: 'success' | 'warning' | 'error';
  trend: number;
}

const Dashboard: React.FC = () => {
  // 统计数据
  const statisticData = [
    {
      title: '总用户数',
      value: 11280,
      icon: <UserOutlined />,
      color: '#1890ff',
      trend: 'up',
      trendValue: '12.5%'
    },
    {
      title: '订单数量',
      value: 8846,
      icon: <ShoppingCartOutlined />,
      color: '#52c41a',
      trend: 'up',
      trendValue: '8.3%'
    },
    {
      title: '总收入',
      value: 126560,
      prefix: '¥',
      icon: <DollarOutlined />,
      color: '#faad14',
      trend: 'down',
      trendValue: '3.2%'
    }
  ];

  // 表格数据
  const tableData: TableDataType[] = [
    {
      key: '1',
      product: 'MacBook Pro',
      sales: 1523,
      revenue: 15230000,
      status: 'success',
      trend: 15.2
    },
    {
      key: '2',
      product: 'iPhone 15 Pro',
      sales: 2341,
      revenue: 23410000,
      status: 'success',
      trend: 22.8
    },
    {
      key: '3',
      product: 'iPad Air',
      sales: 892,
      revenue: 5352000,
      status: 'warning',
      trend: -5.3
    },
    {
      key: '4',
      product: 'AirPods Pro',
      sales: 3421,
      revenue: 6842000,
      status: 'success',
      trend: 18.5
    },
    {
      key: '5',
      product: 'Apple Watch',
      sales: 1234,
      revenue: 4936000,
      status: 'error',
      trend: -8.7
    }
  ];

  // 表格列定义
  const columns = [
    {
      title: '产品名称',
      dataIndex: 'product',
      key: 'product'
    },
    {
      title: '销售量',
      dataIndex: 'sales',
      key: 'sales',
      sorter: (a: TableDataType, b: TableDataType) => a.sales - b.sales
    },
    {
      title: '收入',
      dataIndex: 'revenue',
      key: 'revenue',
      render: (value: number) => `¥${value.toLocaleString()}`,
      sorter: (a: TableDataType, b: TableDataType) => a.revenue - b.revenue
    },
    {
      title: '趋势',
      dataIndex: 'trend',
      key: 'trend',
      render: (value: number) => (
        <span className={value > 0 ? 'text-green-500' : 'text-red-500'}>
          {value > 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />} {Math.abs(value)}%
        </span>
      ),
      sorter: (a: TableDataType, b: TableDataType) => a.trend - b.trend
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: TableDataType['status']) => {
        const colorMap: Record<TableDataType['status'], string> = {
          success: 'success',
          warning: 'warning',
          error: 'error'
        };
        const textMap: Record<TableDataType['status'], string> = {
          success: '正常',
          warning: '警告',
          error: '异常'
        };
        return <Tag color={colorMap[status]}>{textMap[status]}</Tag>;
      }
    }
  ];

  return (
    <div className="dashboard-page">
      {/* 统计卡片 */}
      <Row gutter={[16, 16]} className="mb-6">
        {statisticData.map((stat, index) => (
          <Col xs={24} sm={12} lg={8} key={index}>
            <Card className="statistic-card shadow-md hover:shadow-lg transition-shadow" hoverable>
              <Statistic
                title={stat.title}
                value={stat.value}
                prefix={stat.prefix}
                valueStyle={{ color: stat.color }}
                suffix={
                  <span className={stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}>
                    {stat.trend === 'up' ? <ArrowUpOutlined /> : <ArrowDownOutlined />}{' '}
                    {stat.trendValue}
                  </span>
                }
              />
              <div className="mt-2 text-4xl" style={{ color: stat.color }}>
                {stat.icon}
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Pro Card 示例 */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col span={24}>
          <ProCard title="项目进度" headerBordered className="shadow-md">
            <Row gutter={16}>
              <Col span={8}>
                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <span>后端开发</span>
                    <span className="font-bold">85%</span>
                  </div>
                  <Progress percent={85} status="active" />
                </div>
              </Col>
              <Col span={8}>
                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <span>前端开发</span>
                    <span className="font-bold">70%</span>
                  </div>
                  <Progress percent={70} status="active" strokeColor="#52c41a" />
                </div>
              </Col>
              <Col span={8}>
                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <span>测试</span>
                    <span className="font-bold">45%</span>
                  </div>
                  <Progress percent={45} status="active" strokeColor="#faad14" />
                </div>
              </Col>
            </Row>
          </ProCard>
        </Col>
      </Row>

      {/* 数据表格 */}
      <Card title={<span className="text-xl font-bold">产品销售排行</span>} className="shadow-md">
        <Table columns={columns} dataSource={tableData} pagination={{ pageSize: 5 }} />
      </Card>
    </div>
  );
};

export default Dashboard;
