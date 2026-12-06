import { Layout } from "antd";
import { Navigate, Route, Routes } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import ClassroomPage from "./pages/ClassroomPage";
import StudentPage from "./pages/StudentPage";

const { Sider, Content } = Layout;

export default function App() {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider theme="light" width={220}>
        <Sidebar />
      </Sider>
      <Content style={{ padding: 24 }}>
        <Routes>
          <Route path="/" element={<Navigate to="/classrooms" replace />} />
          <Route path="/classrooms" element={<ClassroomPage />} />
          <Route path="/students" element={<StudentPage />} />
        </Routes>
      </Content>
    </Layout>
  );
}
