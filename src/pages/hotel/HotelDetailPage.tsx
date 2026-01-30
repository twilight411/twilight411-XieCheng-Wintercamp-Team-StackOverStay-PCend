import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Descriptions, Tag, Button, Image, Row, Col, Tabs, Table, message, Space, Modal } from 'antd';
import { EditOutlined, DeleteOutlined, ArrowLeftOutlined, CheckOutlined, CloseOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { Hotel, RoomType } from '../../types';
import { hotelApi, roomTypeApi } from '../../services/api';

const HotelDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [roomTypes, setRoomTypes] = useState<RoomType[]>([]);
  const [loading, setLoading] = useState(true);

  // 模拟酒店详情数据
  const mockHotel: Hotel = {
    id: id || '1',
    name: '北京王府井希尔顿酒店',
    nameEn: 'Hilton Beijing Wangfujing',
    address: '北京市东城区王府井大街88号',
    starRating: 5,
    facilities: ['wifi', 'pool', 'gym', 'spa', 'restaurant', 'parking', 'room_service'],
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
    ],
    latitude: 39.9163,
    longitude: 116.4181,
    description: '北京王府井希尔顿酒店位于北京市东城区王府井大街88号，地处王府井商业区中心位置。酒店拥有各类客房，设施齐全，服务周到，是商务出行和休闲旅游的理想选择。',
    status: 'approved',
    merchantId: 'm1',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20',
  };

  // 模拟房型数据
  const mockRoomTypes: RoomType[] = [
    {
      id: 'r1',
      hotelId: id || '1',
      name: '豪华大床房',
      price: 1280,
      stock: 20,
      facilities: ['wifi', 'tv', 'minibar', 'safe'],
      images: [],
      description: '45平方米豪华大床房，城市景观',
    },
    {
      id: 'r2',
      hotelId: id || '1',
      name: '行政双床房',
      price: 1680,
      stock: 15,
      facilities: ['wifi', 'tv', 'minibar', 'safe', 'lounge'],
      images: [],
      description: '55平方米行政双床房，行政酒廊使用权',
    },
    {
      id: 'r3',
      hotelId: id || '1',
      name: '总统套房',
      price: 8800,
      stock: 2,
      facilities: ['wifi', 'tv', 'minibar', 'safe', 'lounge', 'butler'],
      images: [],
      description: '200平方米总统套房，独立客厅，私人管家服务',
    },
  ];

  const fetchHotelDetail = async () => {
    setLoading(true);
    try {
      // 实际项目中调用API
      // const hotelRes = await hotelApi.getDetail(id!);
      // setHotel(hotelRes.data);
      // const roomRes = await roomTypeApi.getList(id!);
      // setRoomTypes(roomRes.data);

      setHotel(mockHotel);
      setRoomTypes(mockRoomTypes);
    } catch (error: any) {
      message.error('获取酒店详情失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchHotelDetail();
    }
  }, [id]);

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

  const getFacilityIcon = (facility: string) => {
    const icons: Record<string, string> = {
      wifi: '📶',
      pool: '🏊',
      gym: '🏋️',
      spa: '💆',
      restaurant: '🍽️',
      parking: '🅿️',
      room_service: '🛎️',
      tv: '📺',
      minibar: '🍹',
      safe: '🔒',
      lounge: '🍸',
      butler: '👨‍✈️',
    };
    return icons[facility] || '✓';
  };

  const facilityLabels: Record<string, string> = {
    wifi: '免费WiFi',
    pool: '游泳池',
    gym: '健身中心',
    spa: '水疗中心',
    restaurant: '餐厅',
    parking: '停车场',
    room_service: '客房服务',
    tv: '电视',
    minibar: '迷你吧',
    safe: '保险箱',
    lounge: '行政酒廊',
    butler: '私人管家',
  };

  const roomColumns: ColumnsType<RoomType> = [
    {
      title: '房型名称',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <span style={{ fontWeight: 500 }}>{text}</span>,
    },
    {
      title: '价格',
      dataIndex: 'price',
      key: 'price',
      render: (price) => <span style={{ color: '#ff4d4f', fontWeight: 500 }}>¥{price}</span>,
      sorter: (a, b) => a.price - b.price,
    },
    {
      title: '库存',
      dataIndex: 'stock',
      key: 'stock',
    },
    {
      title: '设施',
      dataIndex: 'facilities',
      key: 'facilities',
      render: (facilities) => (
        <Space wrap>
          {facilities?.map((facility) => (
            <Tag key={facility}>
              {getFacilityIcon(facility)} {facilityLabels[facility]}
            </Tag>
          ))}
        </Space>
      ),
    },
  ];

  if (loading) {
    return <div>加载中...</div>;
  }

  if (!hotel) {
    return <div>酒店不存在</div>;
  }

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate('/hotels')}
        >
          返回列表
        </Button>
      </div>

      <Card style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2 style={{ margin: 0 }}>{hotel.name}</h2>
            <p style={{ color: '#999', margin: '8px 0' }}>{hotel.nameEn}</p>
            <Space>
              <Tag color={getStatusColor(hotel.status)}>
                {getStatusText(hotel.status)}
              </Tag>
              <span>{'⭐'.repeat(hotel.starRating)}</span>
            </Space>
          </div>
          <Space>
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={() => navigate(`/hotels/${hotel.id}/edit`)}
            >
              编辑
            </Button>
            {hotel.status === 'offline' && (
              <Button
                type="primary"
                icon={<CheckOutlined />}
                onClick={async () => {
                  try {
                    // await hotelApi.online(hotel.id);
                    message.success('已上线');
                    fetchHotelDetail();
                  } catch (error) {
                    message.error('操作失败');
                  }
                }}
              >
                上线
              </Button>
            )}
            {hotel.status === 'approved' && (
              <Button
                danger
                icon={<CloseOutlined />}
                onClick={async () => {
                  Modal.confirm({
                    title: '确认下线',
                    content: '确定要下线这家酒店吗？',
                    onOk: async () => {
                      try {
                        // await hotelApi.offline(hotel.id);
                        message.success('已下线');
                        fetchHotelDetail();
                      } catch (error) {
                        message.error('操作失败');
                      }
                    },
                  });
                }}
              >
                下线
              </Button>
            )}
          </Space>
        </div>
      </Card>

      <Tabs
        items={[
          {
            key: 'basic',
            label: '基本信息',
            children: (
              <Row gutter={24}>
                <Col span={16}>
                  <Card title="酒店图片" style={{ marginBottom: 16 }}>
                    <Image.PreviewGroup>
                      <Space wrap>
                        {hotel.images.map((url, index) => (
                          <Image
                            key={index}
                            width={200}
                            src={url}
                            style={{ borderRadius: 8 }}
                          />
                        ))}
                      </Space>
                    </Image.PreviewGroup>
                  </Card>
                  <Card title="酒店介绍">
                    <p>{hotel.description}</p>
                  </Card>
                </Col>
                <Col span={8}>
                  <Card title="酒店详情">
                    <Descriptions column={1}>
                      <Descriptions.Item label="地址">{hotel.address}</Descriptions.Item>
                      <Descriptions.Item label="星级">
                        {'⭐'.repeat(hotel.starRating)}
                      </Descriptions.Item>
                      <Descriptions.Item label="创建时间">
                        {hotel.createdAt}
                      </Descriptions.Item>
                      <Descriptions.Item label="更新时间">
                        {hotel.updatedAt}
                      </Descriptions.Item>
                    </Descriptions>
                  </Card>
                  <Card title="设施服务" style={{ marginTop: 16 }}>
                    <Space wrap>
                      {hotel.facilities.map((facility) => (
                        <Tag key={facility} color="blue">
                          {getFacilityIcon(facility)} {facilityLabels[facility]}
                        </Tag>
                      ))}
                    </Space>
                  </Card>
                </Col>
              </Row>
            ),
          },
          {
            key: 'rooms',
            label: '房型管理',
            children: (
              <Card
                title="房型列表"
                extra={
                  <Button type="primary">添加房型</Button>
                }
              >
                <Table
                  columns={roomColumns}
                  dataSource={roomTypes}
                  rowKey="id"
                  pagination={false}
                />
              </Card>
            ),
          },
        ]}
      />
    </div>
  );
};

export default HotelDetailPage;
