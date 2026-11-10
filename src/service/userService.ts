// userService
import { requestApi } from '@/common/lib/axios';
import type { LoginRequest } from '@/service/userService.type';

// 로그인 API 요청
export const fetchPostLogin = async (data: LoginRequest) => {
  return requestApi({
    url: '/api/users/login',
    method: 'POST',
    data,
  });
};

// User profile API 요청
export const fetchGetUserProfile = async () => {
  return requestApi({
    url: '/user/profile',
    method: 'GET',
  });
};
