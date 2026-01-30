import { useState, useEffect } from 'react';
import { Card, Table, Tag, Button, Space, Modal, message, Image, Descriptions, Tabs } from 'antd';
import { CheckOutlined, CloseOutlined, EyeOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { Hotel } from '../../types';
import { hotelApi } from '../../services/api';

const AuditPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [detailVisible, setDetailVisible] = useState(false);

  // 模拟待审核数据
  const mockPendingHotels: Hotel[] = [
    {
      id: '1',
      name: '深圳海岸城凯悦酒店',
      nameEn: 'Hyatt Shenzhen Coast',
      address: '深圳市南山区海岸城',
      starRating: 5,
      facilities: ['wifi', 'pool', 'gym', 'spa', 'restaurant'],
      images: [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
      ],
      latitude: 22.5176,
      longitude: 113.9404,
      description: '深圳海岸城凯悦酒店位于南山区核心商务区，毗邻海岸城购物中心。',
      status: 'pending',
      merchantId: 'm3',
      createdAt: '2024-01-25',
      updatedAt: '2024-01-25',
    },
    {
      id: '2',
      name: '成都IFS国际金融中心斐乐酒店',
      nameEn: 'The Fairmont Chengdu',
      address: '成都市锦江区红星路',
      starRating: 5,
      facilities: ['wifi', 'pool', 'gym', 'spa', 'restaurant', 'lounge'],
      images: [
        'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400',
      ],
      latitude: 30.6586,
      longitude: 104.0665,
      description: '成都IFS国际金融中心斐乐酒店是城市地标性奢华酒店。',
      status: 'pending',
      merchantId: 'm4',
      createdAt: '2024-01-24',
      updatedAt: '2024-01-24',
    },
    {
      id: '3',
      name: '杭州西子湖四季酒店',
      nameEn: 'Four Seasons Hotel Hangzhou at West Lake',
      address: '杭州市西湖区灵隐路',
      starRating: 5,
      facilities: ['wifi', 'pool', 'gym', 'spa', 'restaurant', 'butler'],
      images: [
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400',
      ],
      latitude: 30.2366,
      longitude: 120.1029,
      description: '杭州西子湖四季酒店坐落于西湖景区，是一家禅意十足的奢华度假酒店。',
      status: 'pending',
      merchantId: 'm5',
      createdAt: '2024-01-23',
      updatedAt: '2024-01-23',
    },
  ];

  const fetchPendingHotels = async () => {
    setLoading(true);
    try {
      // 实际项目中调用API
      // const response = await hotelApi.getPendingList({ page: 1, pageSize: 20 });
      // setHotels(response.data.list);

      setHotels(mockPendingHotels);
    } catch (error: any) {
      message.error('获取待审核列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingHotels();
  }, []);

  const handleApprove = (hotel: Hotel) => {
    Modal.confirm({
      title: '确认通过',
      content: `确定通过 "${hotel.name}" 的上线申请吗？`,
      onOk: async () => {
        try {
          // await hotelApi.approve(hotel.id);
          message.success('审核通过');
          fetchPendingHotels();
        } catch (error) {
          message.error('操作失败');
        }
      },
    });
  };

  const handleReject = (hotel: Hotel) => {
    Modal.confirm({
      title: '确认拒绝',
      content: `确定拒绝 "${hotel.name}" 的上线申请吗？`,
      onOk: async () => {
        try {
          // await hotelApi.reject(hotel.id);
          message.success('已拒绝');
          fetchPendingHotels();
        } catch (error) {
          message.error('操作失败');
        }
      },
    });
  };

  const showDetail = (hotel: Hotel) => {
    setSelectedHotel(hotel);
    setDetailVisible(true);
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
      render: (rating) => '⭐'.repeat(rating),
    },
    {
      title: '提交时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: () => <Tag color="gold">待审核</Tag>,
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Button
            type="text"
            icon={<EyeOutlined />}
            onClick={() => showDetail(record)}
          >
            查看
          </Button>
          <Button
            type="text"
            icon={<CheckOutlined />}
            onClick={() => handleApprove(record)}
            style={{ color: '#52c41a' }}
          >
            通过
          </Button>
          <Button
            type="text"
            danger
            icon={<CloseOutlined />}
            onClick={() => handleReject(record)}
          >
            拒绝
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <h2 style={{ margin: 0 }}>审核管理</h2>
        <Tag color="gold" style={{ fontSize: 16, padding: '4px 12px' }}>
          待审核 {hotels.length} 家
        </Tag>
      </div>

      <Card>
        <Table
          columns={columns}
          dataSource={hotels}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Card>

      {/* 详情弹窗 */}
      <Modal
        title="酒店详情"
        open={detailVisible}
        onCancel={() => setDetailVisible(false)}
        footer={[
          <Button key="reject" danger onClick={() => {
            if (selectedHotel) {
              handleReject(selectedHotel);
              setDetailVisible(false);
            }
          }}>
            拒绝
          </Button>,
          <Button key="approve" type="primary" onClick={() => {
            if (selectedHotel) {
              handleApprove(selectedHotel);
              setDetailVisible(false);
            }
          }}>
            通过
          </Button>,
        ]}
        width={800}
      >
        {selectedHotel && (
          <Tabs
            items={[
              {
                key: 'basic',
                label: '基本信息',
                children: (
                  <Descriptions column={2}>
                    <Descriptions.Item label="酒店名称">{selectedHotel.name}</Descriptions.Item>
                    <Descriptions.Item label="英文名称">{selectedHotel.nameEn}</Descriptions.Item>
                    <Descriptions.Item label="地址" span={2}>{selectedHotel.address}</Descriptions.Item>
                    <Descriptions.Item label="星级">{'⭐'.repeat(selectedHotel.starRating)}</Descriptions.Item>
                    <Descriptions.Item label="提交时间">{selectedHotel.createdAt}</Descriptions.Item>
                    <Descriptions.Item label="酒店介绍" span={2}>{selectedHotel.description}</Descriptions.Item>
                  </Descriptions>
                ),
              },
              {
                key: 'images',
                label: '酒店图片',
                children: (
                  <Image.PreviewGroup>
                    <Space wrap>
                      {selectedHotel.images.map((url, index) => (
                        <Image
                          key={index}
                          width={200}
                          src={url}
                          style={{ borderRadius: 8 }}
                        />
                      ))}
                    </Space>
                  </Image.PreviewGroup>
                ),
              },
              {
                key: 'facilities',
                label: '设施服务',
                children: (
                  <Space wrap>
                    {selectedHotel.facilities.map((facility) => (
                      <Tag key={facility} color="blue">{facility}</Tag>
                    ))}
                  </Space>
                ),
              },
            ]}
          />
        )}
      </Modal>
    </div>
  );
};

export default AuditPage;
