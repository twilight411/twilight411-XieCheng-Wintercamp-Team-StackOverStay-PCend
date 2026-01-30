import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Card, Button, Tag, Space, Input, Select, message, Modal } from 'antd';
import { PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { Hotel } from '../../types';
import { hotelApi } from '../../services/api';

const { Search } = Input;

const HotelListPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | undefined>();
  const navigate = useNavigate();

  // 模拟数据
  const mockHotels: Hotel[] = [
    {
      id: '1',
      name: '北京王府井希尔顿酒店',
      nameEn: 'Hilton Beijing Wangfujing',
      address: '北京市东城区王府井大街',
      starRating: 5,
      facilities: ['wifi', 'pool', 'gym', 'spa'],
      images: [],
      latitude: 39.9163,
      longitude: 116.4181,
      description: '位于王府井核心商圈的豪华五星级酒店',
      status: 'approved',
      merchantId: 'm1',
      createdAt: '2024-01-15',
      updatedAt: '2024-01-20',
    },
    {
      id: '2',
      name: '上海外滩华尔道夫酒店',
      nameEn: 'Waldorf Astoria Shanghai on the Bund',
      address: '上海市黄浦区中山东一路',
      starRating: 5,
      facilities: ['wifi', 'pool', 'gym', 'spa', 'restaurant'],
      images: [],
      latitude: 31.2354,
      longitude: 121.4912,
      description: '坐拥外滩黄金地段的顶级奢华酒店',
      status: 'approved',
      merchantId: 'm2',
      createdAt: '2024-01-10',
      updatedAt: '2024-01-18',
    },
    {
      id: '3',
      name: '广州四季酒店',
      nameEn: 'Four Seasons Hotel Guangzhou',
      address: '广州市天河区珠江新城',
      starRating: 5,
      facilities: ['wifi', 'pool', 'gym', 'spa'],
      images: [],
      latitude: 23.1189,
      longitude: 113.3245,
      description: '广州珠江新城标志性豪华酒店',
      status: 'pending',
      merchantId: 'm1',
      createdAt: '2024-01-22',
      updatedAt: '2024-01-22',
    },
  ];

  const fetchHotels = async () => {
    setLoading(true);
    try {
      // 实际项目中调用API
      // const response = await hotelApi.getList({ page, pageSize });
      // setHotels(response.data.list);
      // setTotal(response.data.total);

      // 使用模拟数据
      setHotels(mockHotels);
      setTotal(mockHotels.length);
    } catch (error: any) {
      message.error('获取酒店列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, [page, pageSize, statusFilter]);

  const handleSearch = (value: string) => {
    setSearchKeyword(value);
    // 实际项目中调用搜索API
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这家酒店吗？此操作不可恢复。',
      okText: '确认',
      cancelText: '取消',
      onOk: async () => {
        try {
          // await hotelApi.delete(id);
          message.success('删除成功');
          fetchHotels();
        } catch (error) {
          message.error('删除失败');
        }
      },
    });
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'gold',
      approved: 'green',
      rejected: 'red',
      offline: 'default',
    };
    return colors[status] || 'default';
  };

  const getStatusText = (status: string) => {
    const texts: Record<string, string> = {
      pending: '待审核',
      approved: '已上线',
      rejected: '已拒绝',
      offline: '已下线',
    };
    return texts[status] || status;
  };

  const columns: ColumnsType<Hotel> = [
    {
      title: '酒店名称',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <Space direction="vertical" size={0}>
          <span style={{ fontWeight: 500 }}>{text}</span>
          <span style={{ color: '#999', fontSize: 12 }}>{record.nameEn}</span>
        </Space>
      ),
    },
    {
      title: '地址',
      dataIndex: 'address',
      key: 'address',
      ellipsis: true,
    },
    {
      title: '星级',
      dataIndex: 'starRating',
      key: 'starRating',
      render: (rating) => (
        <span>
          {'⭐'.repeat(rating)}
        </span>
      ),
      sorter: (a, b) => a.starRating - b.starRating,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={getStatusColor(status)}>
          {getStatusText(status)}
        </Tag>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="text"
            icon={<EyeOutlined />}
            onClick={() => navigate(`/hotels/${record.id}`)}
          >
            查看
          </Button>
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => navigate(`/hotels/${record.id}/edit`)}
          >
            编辑
          </Button>
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <h2 style={{ margin: 0 }}>酒店管理</h2>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate('/hotels/new')}
        >
          添加酒店
        </Button>
      </div>

      <Card style={{ marginBottom: 16 }}>
        <Space wrap>
          <Search
            placeholder="搜索酒店名称"
            allowClear
            style={{ width: 250 }}
            onSearch={handleSearch}
            prefix={<SearchOutlined />}
          />
          <Select
            placeholder="状态筛选"
            allowClear
            style={{ width: 150 }}
            onChange={setStatusFilter}
            options={[
              { value: 'pending', label: '待审核' },
              { value: 'approved', label: '已上线' },
              { value: 'rejected', label: '已拒绝' },
              { value: 'offline', label: '已下线' },
            ]}
          />
        </Space>
      </Card>

      <Card>
        <Table
          columns={columns}
          dataSource={hotels}
          rowKey="id"
          loading={loading}
          pagination={{
            current: page,
            pageSize,
            total,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条`,
            onChange: (p, ps) => {
              setPage(p);
              setPageSize(ps);
            },
          }}
        />
      </Card>
    </div>
  );
};

export default HotelListPage;
