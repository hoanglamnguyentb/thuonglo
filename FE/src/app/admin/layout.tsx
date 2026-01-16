'use client';
import { SideNav } from '@/components/layout-components/SideNav';
import { MEDIA_QUERIES, TEMPLATE } from '@/constants/ThemeConstant';
import { useSelector } from '@/store/hooks';
import utils from '@/utils';
import styled from '@emotion/styled';
import { ConfigProvider, Grid, Layout } from 'antd';

import '@/app/assets/css/global.css';
import 'react-toastify/dist/ReactToastify.css';
import '../layout.css';

import Loading from '@/components/shared-components/Loading';
import authService, { User } from '@/services/auth/auth.service';
import { setUserInfo } from '@/store/auth/AuthSlice';
import { setMenuData } from '@/store/menu/MenuSlice';
import { AppDispatch } from '@/store/store';
import { Suspense, useCallback, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { ToastContainer } from 'react-toastify';
//chuyển khu vực của antd về việt nam
import locale from 'antd/locale/vi_VN';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';

import { HeaderNav } from '@/components/layout-components/HeaderNav';
import { Footer } from 'antd/es/layout/layout';
import 'nprogress/nprogress.css';

dayjs.locale('vi');

const { useBreakpoint } = Grid;
const { Content } = Layout;

const AppContent = styled('div')`
  padding: ${TEMPLATE.LAYOUT_CONTENT_GUTTER}px;
  margin-top: ${TEMPLATE.HEADER_HEIGHT}px;
  min-height: calc(100vh - 135px);
  position: relative;
  background-color: #f5f5f5 !important;
  @media ${MEDIA_QUERIES.MOBILE} {
    padding: ${TEMPLATE.LAYOUT_CONTENT_GUTTER_SM}px;
  }
  /* margin-bottom: 30px; */
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch<AppDispatch>();
  const loading = useSelector((state) => state.general.isLoading);
  const navCollapsed = useSelector((state) => state.customizer.isCollapse);
  const screens = utils.getBreakPoint(useBreakpoint());
  const isMobile = screens.length === 0 ? false : !screens.includes('lg');
  const userInfo: User | null = useSelector((state: any) => state.auth.User);

  const getLayoutGutter = () => {
    if (isMobile) {
      return 0;
    }
    return navCollapsed ? TEMPLATE.SIDE_NAV_COLLAPSED_WIDTH : TEMPLATE.SIDE_NAV_WIDTH;
  };

  const getLayoutDirectionGutter = () => {
    return { paddingLeft: getLayoutGutter() };
  };

  const handleGetUserInfo = useCallback(async () => {
    try {
      const response = await authService.getInfo();
      if (response) {
        dispatch(setUserInfo(response));
        dispatch(setMenuData(response));
      }
    } catch (error) {
      console.log(error);
    }
  }, [dispatch]);

  useEffect(() => {
    if (userInfo == null) {
      handleGetUserInfo();
    }
  }, [userInfo, handleGetUserInfo]);

  return (
    <ConfigProvider locale={locale}>
      <Layout>
        <ToastContainer />
        <HeaderNav></HeaderNav>
        <SideNav />
        <Layout style={getLayoutDirectionGutter()}>
          <AppContent>
            {/* <PageHeader display={true} title={``} /> */}
            <Content className="h-10">
              <Suspense fallback={<Loading content="content" />}>{children}</Suspense>
            </Content>
          </AppContent>
          <Footer style={{ textAlign: 'center' }}>
            @Copyright {new Date().getFullYear()}{' '}
            <span className="text-primary">Khiêm Trần Valorant</span>. All Rights Reserved.{' '}
          </Footer>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
}
