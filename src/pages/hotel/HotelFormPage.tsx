import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Form, Input, Select, InputNumber, Button, Card, message, Steps, Upload, Row, Col, Checkbox } from 'antd';
import { UploadOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import type { UploadFile } from 'antd';

const { TextArea } = Input;

const HotelFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  const isEdit = !!id;

  // 模拟获取酒店详情
  useEffect(() => {
    if (isEdit) {
      // 实际项目中调用API获取数据
      // const response = await hotelApi.getDetail(id);
      // form.setFieldsValue(response.data);

      // 模拟数据
      form.setFieldsValue({
        name: '北京王府井希尔顿酒店',
        nameEn: 'Hilton Beijing Wangfujing',
        address: '北京市东城区王府井大街88号',
        starRating: 5,
        description: '位于王府井核心商圈的豪华五星级酒店',
        facilities: ['wifi', 'pool', 'gym', 'spa'],
      });
    }
  }, [id, isEdit, form]);

  const facilityOptions = [
    { label: '📶 免费WiFi', value: 'wifi' },
    { label: '🏊 游泳池', value: 'pool' },
    { label: '🏋️ 健身中心', value: 'gym' },
    { label: '💆 水疗中心', value: 'spa' },
    { label: '🍽️ 餐厅', value: 'restaurant' },
    { label: '🅿️ 停车场', value: 'parking' },
    { label: '🛎️ 客房服务', value: 'room_service' },
  ];

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      const data = {
        ...values,
        images: fileList.map((file) => file.response?.url || file.url).filter(Boolean),
      };

      if (isEdit) {
        // await hotelApi.update(id, data);
        message.success('更新成功');
      } else {
        // await hotelApi.create(data);
        message.success('创建成功');
      }
      navigate('/hotels');
    } catch (error: any) {
      message.error(error.response?.data?.message || '操作失败');
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    {
      title: '基本信息',
      content: (
        <Row gutter={24}>
          <Col span={12}>
            <Form.Item
              name="name"
              label="酒店名称"
              rules={[{ required: true, message: '请输入酒店名称' }]}
            >
              <Input placeholder="请输入酒店中文名称" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="nameEn"
              label="英文名称"
              rules={[{ required: true, message: '请输入英文名称' }]}
            >
              <Input placeholder="请输入酒店英文名称" />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              name="address"
              label="酒店地址"
              rules={[{ required: true, message: '请输入酒店地址' }]}
            >
              <Input placeholder="请输入酒店详细地址" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="starRating"
              label="酒店星级"
              rules={[{ required: true, message: '请选择星级' }]}
            >
              <Select
                placeholder="请选择酒店星级"
                options={[
                  { value: 3, label: '⭐⭐⭐ 三星级' },
                  { value: 4, label: '⭐⭐⭐⭐ 四星级' },
                  { value: 5, label: '⭐⭐⭐⭐⭐ 五星级' },
                ]}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="latitude"
              label="纬度"
            >
              <InputNumber placeholder="请输入纬度" style={{ width: '100%' }} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="longitude"
              label="经度"
            >
              <InputNumber placeholder="请输入经度" style={{ width: '100%' }} />
            </Form.Item>
          </Col>
        </Row>
      ),
    },
    {
      title: '详细信息',
      content: (
        <>
          <Form.Item
            name="description"
            label="酒店介绍"
            rules={[{ required: true, message: '请输入酒店介绍' }]}
          >
            <TextArea
              rows={6}
              placeholder="请输入酒店的详细介绍"
              showCount
              maxLength={1000}
            />
          </Form.Item>
          <Form.Item
            name="facilities"
            label="设施服务"
            rules={[{ required: true, message: '请选择设施服务' }]}
          >
            <Checkbox.Group options={facilityOptions} />
          </Form.Item>
        </>
      ),
    },
    {
      title: '上传图片',
      content: (
        <Form.Item
          name="images"
          label="酒店图片"
          extra="支持jpg/png格式，单张最大5MB"
        >
          <Upload
            listType="picture-card"
            fileList={fileList}
            onChange={({ fileList }) => setFileList(fileList)}
            beforeUpload={() => false}
            maxCount={9}
          >
            {fileList.length >= 9 ? null : (
              <div>
                <UploadOutlined />
                <div style={{ marginTop: 8 }}>上传图片</div>
              </div>
            )}
          </Upload>
        </Form.Item>
      ),
    },
  ];

  const nextStep = async () => {
    try {
      if (currentStep === 0) {
        await form.validateFields(['name', 'nameEn', 'address', 'starRating']);
      } else if (currentStep === 1) {
        await form.validateFields(['description', 'facilities']);
      }
      setCurrentStep(currentStep + 1);
    } catch (error) {
      // 验证失败
    }
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate('/hotels')}
        >
          返回
        </Button>
      </div>

      <Card title={isEdit ? '编辑酒店' : '添加酒店'}>
        <Steps
          current={currentStep}
          items={steps.map((item) => ({ title: item.title }))}
          style={{ marginBottom: 32 }}
        />

        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{ starRating: 4 }}
        >
          {steps[currentStep].content}

          <Form.Item style={{ marginTop: 32 }}>
            <Space>
              {currentStep > 0 && (
                <Button onClick={prevStep}>
                  上一步
                </Button>
              )}
              {currentStep < steps.length - 1 && (
                <Button type="primary" onClick={nextStep}>
                  下一步
                </Button>
              )}
              {currentStep === steps.length - 1 && (
                <Button type="primary" htmlType="submit" loading={loading}>
                  {isEdit ? '保存修改' : '提交审核'}
                </Button>
              )}
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default HotelFormPage;
