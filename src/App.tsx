import { Layout } from "antd";
import Sidebar from "./components/Sidebar";
import ClassroomPage from "./pages/ClassroomPage";

const { Sider, Content } = Layout;

export default function App() {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider theme="light" width={220}>
        <Sidebar />
      </Sider>
      <Content style={{ padding: 24 }}>
        <ClassroomPage />
      </Content>
    </Layout>
  );
}
