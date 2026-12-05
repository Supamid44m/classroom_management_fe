import type { ReactNode } from "react";
import { Button, Card, Form, Space } from "antd";

export type SearchValues = Record<string, unknown>;

interface Props {
  children: ReactNode;
  onSearch: (values: SearchValues) => void;
}

function clean(values: SearchValues): SearchValues {
  return Object.fromEntries(
    Object.entries(values).filter(([, v]) => v !== undefined && v !== null && v !== ""),
  );
}

export default function SearchForm({ children, onSearch }: Props) {
  const [form] = Form.useForm<SearchValues>();

  return (
    <Card size="small" style={{ marginBottom: 16 }}>
      <Form
        form={form}
        layout="inline"
        onFinish={(values) => onSearch(clean(values))}
        style={{ rowGap: 12 }}
      >
        {children}
        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit">
              ค้นหา
            </Button>
            <Button
              onClick={() => {
                form.resetFields();
                onSearch({});
              }}
            >
              ล้างค่า
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
}
