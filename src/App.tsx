import { useState } from "react";
import { Layout } from "antd";
import Sidebar from "./components/Sidebar";
import ClassroomPage from "./pages/ClassroomPage";
import StudentPage from "./pages/StudentPage";

const { Sider, Content } = Layout;

export default function App() {
  const [page, setPage] = useState("classrooms");

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider theme="light" width={220}>
        <Sidebar selectedKey={page} onSelect={setPage} />
      </Sider>
      <Content style={{ padding: 24 }}>
        {page === "students" ? <StudentPage /> : <ClassroomPage />}
      </Content>
    </Layout>
  );
}
