import { Menu } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import { sidebarMenuItems } from "../data/component/sidebarMenu";

export default function Sidebar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const selectedKey = pathname === "/" ? "classrooms" : pathname.split("/")[1];

  return (
    <Menu
      mode="inline"
      selectedKeys={[selectedKey]}
      onClick={({ key }) => navigate(`/${key}`)}
      items={sidebarMenuItems}
      style={{ height: "100%" }}
    />
  );
}
