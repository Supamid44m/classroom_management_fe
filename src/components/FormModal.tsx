import { useState } from "react";
import type { ReactNode } from "react";
import { Form, Modal, message } from "antd";
import { isAxiosError } from "axios";

interface Props<V> {
  title: string;
  open: boolean;
  initialValues?: Partial<V>;
  okText?: string;
  onSubmit: (values: V) => Promise<void> | void;
  onClose: () => void;
  children: ReactNode;
}

export default function FormModal<V extends object>({
  title,
  open,
  initialValues,
  okText = "บันทึก",
  onSubmit,
  onClose,
  children,
}: Props<V>) {
  const [form] = Form.useForm<V>();
  const [saving, setSaving] = useState(false);

  async function handleOk() {
    let values: V;
    try {
      values = await form.validateFields();
    } catch {
      return; 
    }
    setSaving(true);
    try {
      await onSubmit(values);
      message.success("บันทึกข้อมูลสำเร็จ");
      onClose();
    } catch (e) {
      console.error("Submit failed:", e);
      const detail = isAxiosError(e) ? e.response?.data?.message : undefined;
      message.error(`บันทึกข้อมูลไม่สำเร็จ${detail ? `: ${[detail].flat().join(", ")}` : ""}`);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      centered
      destroyOnHidden
      title={title}
      open={open}
      okText={okText}
      cancelText="ยกเลิก"
      confirmLoading={saving}
      maskClosable={!saving}
      onOk={handleOk}
      onCancel={onClose}
    >
      <Form<V> form={form} preserve={false} layout="vertical" initialValues={initialValues as never} style={{ marginTop: 16 }}>
        {children}
      </Form>
    </Modal>
  );
}
