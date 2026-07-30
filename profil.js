import { useEffect } from "react";
import Link from "next/link";
import {
    Layout,
    Menu,
    Typography,
    Card,
    Space,
    Button,
    Avatar,
    message,
} from "antd";
import {
    HomeOutlined,
    UserOutlined,
    DashboardOutlined,
} from "@ant-design/icons";

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

export default function Profil() {
    useEffect(() => {
        message.success("Nice to meet you!");
    }, []);

    return (
        <Layout style={{ minHeight: "100vh" }}>
            <Header style={{ display: "flex", alignItems: "center" }}>
                <div
                    style={{
                        color: "#fff",
                        fontWeight: "bold",
                        fontSize: 18,
                        marginRight: 32,
                    }}
                >
                    SM
                </div>
                <Menu
                    theme="dark"
                    mode="horizontal"
                    defaultSelectedKeys={["profil"]}
                    style={{ flex: 1 }}
                    items={[
                        {
                            key: "home",
                            icon: <HomeOutlined />,
                            label: <Link href="/">Home</Link>,
                        },
                        {
                            key: "profil",
                            icon: <UserOutlined />,
                            label: <Link href="/profil">Profil</Link>,
                        },
                        {
                            key: "dashboard",
                            icon: <DashboardOutlined />,
                            label: <Link href="/dashboard">Dashboard</Link>,
                        },
                    ]}
                />
            </Header>

            <Content
                style={{
                    padding: "40px 24px",
                    display: "flex",
                    justifyContent: "center",
                }}
            >
                <Card style={{ width: 400 }}>
                    <Space orientation="vertical" size="middle" style={{ width: "100%" }}>
                        <div style={{ textAlign: "center" }}>
                            <Avatar size={80} icon={<UserOutlined />} />
                        </div>

                        <div>
                            <Title level={4} style={{ marginBottom: 4 }}>
                                Nama Lengkap
                            </Title>
                            <Text>Sharron Maddeline</Text>
                        </div>

                        <div>
                            <Title level={5} style={{ marginBottom: 4 }}>
                                Kelas
                            </Title>
                            <Text>XI RPL</Text>
                        </div>

                        <div>
                            <Title level={5} style={{ marginBottom: 4 }}>
                                Jurusan
                            </Title>
                            <Text>Rekayasa Perangkat Lunak</Text>
                        </div>

                        <div>
                            <Title level={5} style={{ marginBottom: 4 }}>
                                Hobi
                            </Title>
                            <Text>Main Game, Nonton Film, Tidur</Text>
                        </div>

                        <Space style={{ marginTop: 16 }}>
                            <Button type="primary">Edit</Button>
                            <Button danger>Logout</Button>
                        </Space>
                    </Space>
                </Card>
            </Content>

            <Footer style={{ textAlign: "center" }}>©2026</Footer>
        </Layout>
    );
}