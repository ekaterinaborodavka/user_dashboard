import { Button, Form, Input, Typography } from "antd";
import { useEffect } from "react";
import { useAuth } from "../features/auth/useAuth";
import { useNavigate } from "react-router-dom";

export const LoginPage = () => {
  const { login, loading, error, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  const onFinish = (values: { username: string; password: string }) => {
    login(values);
  };

  return (
    <div className="login-page">
      <div className="login-page__card">
        <Form
          onFinish={onFinish}
          style={{ maxWidth: 400, margin: "100px auto" }}
        >
          <Typography.Title level={3}>Login</Typography.Title>

          <Form.Item
            name="username"
            rules={[{ required: true, message: "Username is required" }]}
          >
            <Input placeholder="Username" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "Password is required" }]}
          >
            <Input.Password placeholder="Password" />
          </Form.Item>

          {error && (
            <Typography.Text type="danger" style={{ marginBottom: 12 }}>
              {error}
            </Typography.Text>
          )}

          <Button type="primary" htmlType="submit" loading={loading} block>
            Login
          </Button>
        </Form>
      </div>
    </div>
  );
};
