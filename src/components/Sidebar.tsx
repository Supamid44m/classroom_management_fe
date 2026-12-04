import { Menu } from "antd";
import { sidebarMenuItems } from "../data/component/sidebarMenu";

const  menuItems = sidebarMenuItems

export default function Sidebar() {
  return <Menu mode="inline" defaultSelectedKeys={["classrooms"]} items={menuItems} style={{ height: "100%" }} />;
}
