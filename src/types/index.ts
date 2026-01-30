// 用户类型定义
export interface User {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'merchant' | 'admin';
  createdAt: string;
}

// 酒店类型定义
export interface Hotel {
  id: string;
  name: string;
  nameEn: string;
  address: string;
  starRating: number;
  facilities: string[];
  images: string[];
  latitude: number;
  longitude: number;
  description: string;
  status: 'pending' | 'approved' | 'rejected' | 'offline';
  merchantId: string;
  createdAt: string;
  updatedAt: string;
}

// 房型类型定义
export interface RoomType {
  id: string;
  hotelId: string;
  name: string;
  price: number;
  stock: number;
  facilities: string[];
  images: string[];
  description: string;
}

// 订单类型定义
export interface Order {
  id: string;
  userId: string;
  hotelId: string;
  roomTypeId: string;
  checkInDate: string;
  checkOutDate: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

// API响应类型
export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

// 登录请求
export interface LoginRequest {
  username: string;
  password: string;
}

// 登录响应
export interface LoginResponse {
  token: string;
  user: User;
}

// 分页参数
export interface PaginationParams {
  page: number;
  pageSize: number;
}

// 分页响应
export interface PaginatedResponse<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}
