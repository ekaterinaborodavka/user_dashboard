import { Table, Typography, Layout } from "antd";
import { useAuth } from "../features/auth/useAuth";
import { useFetchUsers } from "../features/users/useFetchUsers";

export const DashboardPage = () => {
  const { user } = useAuth();
  const { users, loading } = useFetchUsers();

  return (
    <Layout className="dashboard-page">
      <Typography.Title level={3} className="dashboard-title">
        Welcome, {user?.firstName}
      </Typography.Title>

      <Typography.Paragraph className="user-info">
        <div className="user-info__row">
          <Typography.Text strong>Name:</Typography.Text> {user?.firstName} {user?.lastName}
        </div>
        <div className="user-info__row">
          <Typography.Text strong>Email:</Typography.Text> {user?.email}
        </div>
      </Typography.Paragraph>

      <div className="dashboard-table">
        <Table
          loading={loading}
          dataSource={users}
          rowKey="id"
          columns={[
            { title: "First Name", dataIndex: "firstName" },
            { title: "Last Name", dataIndex: "lastName" },
            { title: "Age", dataIndex: "age" },
          ]}
        />
      </div>
    </Layout>
  );
};
