import { Link } from 'react-router-dom';
import { Card, Row, Col, Statistic, Table, Tag, Button, Progress } from 'antd';
import {
  HotelOutlined,
  UserOutlined,
  DollarOutlined,
  RiseOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface DataType {
  key: string;
  name: string;
  visitors: number;
  orders: number;
  revenue: number;
  rate: number;
}

const DashboardPage: React.FC = () => {
  const columns: ColumnsType<DataType> = [
    {
      title: '酒店名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '今日访客',
      dataIndex: 'visitors',
      key: 'visitors',
      sorter: (a, b) => a.visitors - b.visitors,
    },
    {
      title: '今日订单',
      dataIndex: 'orders',
      key: 'orders',
      sorter: (a, b) => a.orders - b.orders,
    },
    {
      title: '今日营收',
      dataIndex: 'revenue',
      key: 'revenue',
      render: (value) => `¥${value.toLocaleString()}`,
      sorter: (a, b) => a.revenue - b.revenue,
    },
    {
      title: '转化率',
      dataIndex: 'rate',
      key: 'rate',
      render: (value) => (
        <Progress
          percent={value}
          size="small"
          status={value > 50 ? 'success' : 'active'}
        />
      ),
    },
  ];

  const data: DataType[] = [
    {
      key: '1',
      name: '北京王府井希尔顿酒店',
      visitors: 1234,
      orders: 56,
      revenue: 89600,
      rate: 68,
    },
    {
      key: '2',
      name: '上海外滩华尔道夫酒店',
      visitors: 2156,
      orders: 89,
      revenue: 156700,
      rate: 75,
    },
    {
      key: '3',
      name: '广州四季酒店',
      visitors: 987,
      orders: 34,
      revenue: 45200,
      rate: 52,
    },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>数据概览</h2>

      {/* 统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card hoverable>
            <Statistic
              title="酒店总数"
              value={128}
              prefix={<HotelOutlined style={{ color: '#1890ff' }} />}
              suffix="家"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card hoverable>
            <Statistic
              title="今日订单"
              value={356}
              prefix={<DollarOutlined style={{ color: '#52c41a' }} />}
              suffix="单"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card hoverable>
            <Statistic
              title="今日营收"
              value={528000}
              prefix={<RiseOutlined style={{ color: '#722ed1' }} />}
              suffix="元"
              precision={0}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card hoverable>
            <Statistic
              title="活跃商户"
              value={89}
              prefix={<UserOutlined style={{ color: '#fa8c16' }} />}
              suffix="位"
            />
          </Card>
        </Col>
      </Row>

      {/* 酒店数据表格 */}
      <Card
        title="热门酒店数据"
        extra={
          <Link to="/hotels">
            查看全部 <ArrowRightOutlined />
          </Link>
        }
      >
        <Table
          columns={columns}
          dataSource={data}
          pagination={false}
        />
      </Card>

      {/* 快捷操作 */}
      <Row gutter={16} style={{ marginTop: 24 }}>
        <Col span={12}>
          <Card title="待审核酒店" extra={<Tag color="warning">3</Tag>}>
            <p>有 3 家酒店等待审核发布</p>
            <Link to="/audit">
              <Button type="primary">去审核</Button>
            </Link>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="快捷操作">
            <Row gutter={16}>
              <Col span={12}>
                <Link to="/hotels/new">
                  <Button type="primary" block>
                    添加酒店
                  </Button>
                </Link>
              </Col>
              <Col span={12}>
                <Link to="/hotels">
                  <Button block>管理酒店</Button>
                </Link>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardPage;
