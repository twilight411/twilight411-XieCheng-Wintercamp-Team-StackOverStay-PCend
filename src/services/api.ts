import axios from 'axios';
import type {
  ApiResponse,
  LoginRequest,
  LoginResponse,
  Hotel,
  RoomType,
  User,
  PaginatedResponse,
  PaginationParams,
} from '../types';

// 创建axios实例
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// 认证相关API
export const authApi = {
  login: (data: LoginRequest) =>
    api.post<ApiResponse<LoginResponse>>('/auth/login', data),

  register: (data: Partial<User> & { password: string }) =>
    api.post<ApiResponse<LoginResponse>>('/auth/register', data),

  logout: () => api.post<ApiResponse<void>>('/auth/logout'),

  getProfile: () => api.get<ApiResponse<User>>('/auth/profile'),
};

// 酒店相关API
export const hotelApi = {
  // 获取酒店列表（分页）
  getList: (params: PaginationParams) =>
    api.get<ApiResponse<PaginatedResponse<Hotel>>>('/hotels', { params }),

  // 获取酒店详情
  getDetail: (id: string) =>
    api.get<ApiResponse<Hotel>>(`/hotels/${id}`),

  // 创建酒店（商户）
  create: (data: Partial<Hotel>) =>
    api.post<ApiResponse<Hotel>>('/hotels', data),

  // 更新酒店
  update: (id: string, data: Partial<Hotel>) =>
    api.put<ApiResponse<Hotel>>(`/hotels/${id}`, data),

  // 删除酒店
  delete: (id: string) =>
    api.delete<ApiResponse<void>>(`/hotels/${id}`),

  // 审核酒店（管理员）
  approve: (id: string) =>
    api.put<ApiResponse<Hotel>>(`/hotels/${id}/approve`),

  // 下线酒店
  offline: (id: string) =>
    api.put<ApiResponse<Hotel>>(`/hotels/${id}/offline`),

  // 上线酒店
  online: (id: string) =>
    api.put<ApiResponse<Hotel>>(`/hotels/${id}/online`),

  // 获取待审核列表（管理员）
  getPendingList: (params: PaginationParams) =>
    api.get<ApiResponse<PaginatedResponse<Hotel>>>('/hotels/pending', { params }),
};

// 房型相关API
export const roomTypeApi = {
  // 获取房型列表
  getList: (hotelId: string) =>
    api.get<ApiResponse<RoomType[]>>(`/hotels/${hotelId}/room-types`),

  // 创建房型
  create: (hotelId: string, data: Partial<RoomType>) =>
    api.post<ApiResponse<RoomType>>(`/hotels/${hotelId}/room-types`, data),

  // 更新房型
  update: (hotelId: string, id: string, data: Partial<RoomType>) =>
    api.put<ApiResponse<RoomType>>(`/hotels/${hotelId}/room-types/${id}`, data),

  // 删除房型
  delete: (hotelId: string, id: string) =>
    api.delete<ApiResponse<void>>(`/hotels/${hotelId}/room-types/${id}`),
};

// 用户相关API（管理员）
export const userApi = {
  // 获取用户列表
  getList: (params: PaginationParams) =>
    api.get<ApiResponse<PaginatedResponse<User>>>('/users', { params }),

  // 获取商户列表
  getMerchantList: (params: PaginationParams) =>
    api.get<ApiResponse<PaginatedResponse<User>>>('/users/merchants', { params }),

  // 更新用户状态
  updateStatus: (id: string, status: string) =>
    api.put<ApiResponse<User>>(`/users/${id}/status`, { status }),
};

export default api;
