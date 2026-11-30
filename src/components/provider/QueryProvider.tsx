'use client';

import { environmentManager, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';

import type { ChildrenType } from '@/common/types/common';

let browserQueryClient: QueryClient | undefined = undefined;

const makeQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // 4xx(400, 401, 404 ...) 는 다시 보내도 결과가 같으므로 재시도에서 빼려면 아래로 교체한다 (408, 429 는 정책에 따라)
        // retry: (failureCount: number, error: Error) => {
        //   const status = isAxiosError(error) ? error.response?.status : undefined; // import { isAxiosError } from 'axios';
        //   if (status && status >= 400 && status < 500) {
        //     return false;
        //   }
        //   return failureCount < 2;
        // },
        retry: (failureCount: number) => failureCount < 2,
        refetchOnWindowFocus: false,
      },
      mutations: {
        // 저장·로그인 같은 요청은 자동 재시도하면 중복 반영될 수 있으므로 재시도하지 않는다
        retry: false,
      },
    },
  });
};

// TanStack Query Advanced SSR 가이드(App Router) 방식
// https://tanstack.com/query/v5/docs/framework/react/guides/advanced-ssr
const getQueryClient = () => {
  // 서버: 요청마다 새로 만들어 사용자 간 캐시가 섞이지 않게 한다
  if (environmentManager.isServer()) {
    return makeQueryClient();
  }

  // 브라우저: 하나만 만들어 재사용한다 (첫 렌더 중 suspend 되어도 새로 만들지 않도록)
  if (!browserQueryClient) {
    browserQueryClient = makeQueryClient();
  }

  return browserQueryClient;
};

export const QueryProvider = ({ children }: { children: ChildrenType }) => {
  // useState 로 만들지 않는다: 위에 Suspense 경계가 없으면 첫 렌더가 suspend 될 때 React 가 상태를 버려 client 가 다시 만들어진다
  const queryClient = getQueryClient();

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
};
