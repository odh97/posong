import axios from 'axios';

import { Logger } from '@/common/utils/logger';

export const requestApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    'Content-Type': 'application/json;charset=utf-8;',
  },
  withCredentials: true,
  timeout: 20000,
});

// 요청 인터셉터 설정
requestApi.interceptors.request.use((config) => {
  // TODO: 토큰 정책에 따라 토큰을 가져와서 헤더에 추가하는 로직을 구현해야 합니다.
  // const token = localStorage.getItem('accessToken');

  // if (token) {
  //   config.headers.Authorization = `Bearer ${token}`;
  // }

  return config;
});

// 응답 인터셉터 설정
requestApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // 에러 객체 전체에는 요청 본문(비밀번호 등)·헤더(토큰)가 들어 있으므로 필요한 값만 골라서 기록한다
      Logger.log('axios error', {
        method: error.config?.method,
        url: error.config?.url,
        status: error.response.status,
        code: error.code,
      });
    }

    // 401 Unauthorized , 403 Forbidden 등 인증 관련 오류 처리
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      // 인증 오류 처리 로직 추가
      Logger.log('인증 오류 발생');
    }

    return Promise.reject(error);
  }
);
