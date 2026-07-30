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
    IdcardOutlined,
    BookOutlined,
    StarOutlined,
    CheckCircleOutlined,
    DashboardOutlined,
} from "@ant-design/icons";

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

export default function Dashboard() {
    useEffect(() => {
        message.success("Lihat lebih lanjut!");
    }, []);

    const handleViewProfile = () => {
        message.info("Mengarahkan ke halaman profil...");
    };

    const handleLogout = () => {
        message.warning("Anda telah logout.");
    };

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
                    defaultSelectedKeys={["dashboard"]}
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
                <Card style={{ width: 450 }}>
                    <Space orientation="vertical" size="middle" style={{ width: "100%" }}>
                        <div style={{ textAlign: "center" }}>
                            <Avatar size={90} icon={<UserOutlined />} />
                            <Title level={3} style={{ marginTop: 12, marginBottom: 0 }}>
                                Student Dashboard
                            </Title>
                        </div>

                        <div>
                            <Space>
                                <UserOutlined />
                                <Title level={5} style={{ margin: 0 }}>
                                    Nama Lengkap
                                </Title>
                            </Space>
                            <Text style={{ marginLeft: 24, display: "block" }}>
                                Sharron Maddeline
                            </Text>
                        </div>

                        <div>
                            <Space>
                                <IdcardOutlined />
                                <Title level={5} style={{ margin: 0 }}>
                                    NIM / Student ID
                                </Title>
                            </Space>
                            <Text style={{ marginLeft: 24, display: "block" }}>
                                2023110045
                            </Text>
                        </div>

                        <div>
                            <Space>
                                <BookOutlined />
                                <Title level={5} style={{ margin: 0 }}>
                                    Semester Aktif
                                </Title>
                            </Space>
                            <Text style={{ marginLeft: 24, display: "block" }}>
                                Semester 1
                            </Text>
                        </div>

                        <div>
                            <Space>
                                <StarOutlined />
                                <Title level={5} style={{ margin: 0 }}>
                                    IPK (GPA)
                                </Title>
                            </Space>
                            <Text style={{ marginLeft: 24, display: "block" }}>
                                3.75 / 4.00
                            </Text>
                        </div>

                        <div>
                            <Space>
                                <CheckCircleOutlined style={{ color: "green" }} />
                                <Title level={5} style={{ margin: 0 }}>
                                    Status
                                </Title>
                            </Space>
                            <Text style={{ marginLeft: 24, display: "block", color: "green" }}>
                                Aktif
                            </Text>
                        </div>

                        <Space style={{ marginTop: 16 }}>
                            <Button type="primary" onClick={handleViewProfile}>
                                <Link href="/profil" style={{ color: "inherit" }}>
                                    View Profile
                                </Link>
                            </Button>
                            <Button type="default" onClick={handleLogout}>
                                Log Out
                            </Button>
                        </Space>
                    </Space>
                </Card>
            </Content>

            <Footer style={{ textAlign: "center" }}>©2026</Footer>
        </Layout>
    );
}