import { Menu } from "antd";
import { sidebarMenuItems } from "../data/component/sidebarMenu";

interface Props {
  selectedKey: string;
  onSelect: (key: string) => void;
}

export default function Sidebar({ selectedKey, onSelect }: Props) {
  return (
    <Menu
      mode="inline"
      selectedKeys={[selectedKey]}
      onClick={({ key }) => onSelect(key)}
      items={sidebarMenuItems}
      style={{ height: "100%" }}
    />
  );
}
