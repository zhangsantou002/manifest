import React, { useState, useEffect } from 'react';
import { Card, Table, Spin, Button, Space, Tag, Modal, Form, Input, DatePicker, Select } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { safeFormatDate, safeParseDate, getCurrentISODate, toISOString } from '../utils/dateUtils';
import { validateProduct, sanitizeProduct } from '../utils/validationUtils';

const { Option } = Select;

interface Product {
  id: string;
  name: string;
  category: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  description?: string;
}

const ProductList: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form] = Form.useForm();

  // 模拟数据
  const mockProducts: Product[] = [
    {
      id: '1',
      name: '实木餐桌',
      category: '餐桌',
      status: 'active',
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-01-20T14:20:00Z',
      description: '高品质实木餐桌，适合4-6人使用'
    },
    {
      id: '2',
      name: '布艺沙发',
      category: '沙发',
      status: 'inactive',
      createdAt: '2024-01-10T09:15:00Z',
      updatedAt: '2024-01-18T16:45:00Z',
      description: '舒适布艺沙发，三人座'
    },
    {
      id: '3',
      name: '书柜',
      category: '书柜',
      status: 'active',
      createdAt: '2024-01-12T11:00:00Z',
      updatedAt: '2024-01-19T13:30:00Z',
      description: '多层书柜，带玻璃门'
    }
  ];

  useEffect(() => {
    // 模拟API调用
    setTimeout(() => {
      // 验证和清理模拟数据
      const validatedProducts = mockProducts.map(product => {
        const validation = validateProduct(product);
        if (!validation.isValid) {
          console.warn('Invalid product data:', validation.errors);
        }
        return sanitizeProduct(product);
      });
      
      setProducts(validatedProducts);
      setLoading(false);
    }, 1000);
  }, []);

  // 使用安全的日期工具函数
  const renderDate = (dateString: string) => {
    return safeFormatDate(dateString);
  };

  const columns = [
    {
      title: '产品名称',
      dataIndex: 'name',
      key: 'name',
      width: 200,
    },
    {
      title: '类别',
      dataIndex: 'category',
      key: 'category',
      width: 120,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => (
        <Tag color={status === 'active' ? 'green' : 'red'}>
          {status === 'active' ? '启用' : '禁用'}
        </Tag>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 180,
      render: (dateString: string) => renderDate(dateString),
    },
    {
      title: '更新时间',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      width: 180,
      render: (dateString: string) => renderDate(dateString),
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_: any, record: Product) => (
        <Space size="middle">
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Button
            type="link"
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

  const handleAdd = () => {
    setEditingProduct(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    form.setFieldsValue({
      ...product,
      createdAt: safeParseDate(product.createdAt),
      updatedAt: safeParseDate(product.updatedAt),
    });
    setModalVisible(true);
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个产品吗？',
      onOk: () => {
        setProducts(products.filter(p => p.id !== id));
      },
    });
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      const now = getCurrentISODate();
      
      if (editingProduct) {
        // 编辑现有产品
        const updatedProduct: Product = {
          ...editingProduct,
          ...values,
          updatedAt: now,
          createdAt: toISOString(values.createdAt),
        };
        
        // 验证更新后的产品数据
        const validation = validateProduct(updatedProduct);
        if (!validation.isValid) {
          console.error('Invalid product data:', validation.errors);
          return;
        }
        
        setProducts(products.map(p => p.id === editingProduct.id ? updatedProduct : p));
      } else {
        // 添加新产品
        const newProduct: Product = {
          id: Date.now().toString(),
          ...values,
          createdAt: toISOString(values.createdAt),
          updatedAt: now,
        };
        
        // 验证新产品数据
        const validation = validateProduct(newProduct);
        if (!validation.isValid) {
          console.error('Invalid product data:', validation.errors);
          return;
        }
        
        setProducts([...products, newProduct]);
      }
      
      setModalVisible(false);
      form.resetFields();
    } catch (error) {
      console.error('Form validation error:', error);
    }
  };

  const handleModalCancel = () => {
    setModalVisible(false);
    form.resetFields();
  };

  return (
    <div>
      <Card
        title="产品列表"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            添加产品
          </Button>
        }
      >
        <Spin spinning={loading}>
          <Table
            columns={columns}
            dataSource={products}
            rowKey="id"
            pagination={{
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `第 ${range[0]}-${range[1]} 条，共 ${total} 条`,
            }}
            scroll={{ x: 1200 }}
          />
        </Spin>
      </Card>

      <Modal
        title={editingProduct ? '编辑产品' : '添加产品'}
        open={modalVisible}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={{
            status: 'active',
          }}
        >
          <Form.Item
            name="name"
            label="产品名称"
            rules={[{ required: true, message: '请输入产品名称' }]}
          >
            <Input placeholder="请输入产品名称" />
          </Form.Item>

          <Form.Item
            name="category"
            label="类别"
            rules={[{ required: true, message: '请选择类别' }]}
          >
            <Select placeholder="请选择类别">
              <Option value="餐桌">餐桌</Option>
              <Option value="沙发">沙发</Option>
              <Option value="书柜">书柜</Option>
              <Option value="床">床</Option>
              <Option value="椅子">椅子</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="status"
            label="状态"
            rules={[{ required: true, message: '请选择状态' }]}
          >
            <Select placeholder="请选择状态">
              <Option value="active">启用</Option>
              <Option value="inactive">禁用</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="description"
            label="描述"
          >
            <Input.TextArea rows={3} placeholder="请输入产品描述" />
          </Form.Item>

          {editingProduct && (
            <>
              <Form.Item
                name="createdAt"
                label="创建时间"
              >
                <DatePicker
                  showTime
                  format="YYYY-MM-DD HH:mm:ss"
                  placeholder="选择创建时间"
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </>
          )}
        </Form>
      </Modal>
    </div>
  );
};

export default ProductList;