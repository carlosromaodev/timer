import { Outlet } from 'react-router-dom';
import { Headers } from '../components/Header';
import { Layout } from './style';

export function LayoutProject() {
  return (
    <Layout>
      <Headers />
      <Outlet />
    </Layout>
  );
}
