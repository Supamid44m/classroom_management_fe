import { Button, Popconfirm, Space, message } from "antd";

interface Props {
  deleteTitle?: string;
  deleteDescription?: string;
  onDelete?: () => Promise<void> | void;
  onEdit?: () => void;
}

export default function TableActions({
  deleteTitle = "ยืนยันการลบ",
  deleteDescription = "ข้อมูลที่ลบแล้วจะไม่แสดงในรายการ ต้องการลบหรือไม่?",
  onDelete,
  onEdit,
}: Props) {
  async function handleDelete() {
    try {
      await onDelete?.();
      message.success("ลบข้อมูลสำเร็จ");
    } catch (e) {
      console.error("Delete failed:", e);
      message.error("ลบข้อมูลไม่สำเร็จ");
    }
  }

  return (
    <Space>
      <Popconfirm
        title={deleteTitle}
        description={deleteDescription}
        okText="ลบ"
        cancelText="ยกเลิก"
        okButtonProps={{ danger: true }}
        onConfirm={handleDelete}
      >
        <Button size="small" onClick={onEdit}>
          แก้ไข
        </Button>
        <Button size="small" danger>
          นำออก
        </Button>
      </Popconfirm>
    </Space>
  );
}
