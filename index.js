import Link from "next/link";
import { Layout, Menu, Typography, Card } from "antd";
import {
    HomeOutlined,
    UserOutlined,
    DashboardOutlined,
} from "@ant-design/icons";

const { Header, Content, Footer } = Layout;
const { Title, Paragraph } = Typography;

export default function Home() {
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
                    defaultSelectedKeys={["home"]}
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

            <Content style={{ padding: "40px 24px" }}>
                <Card style={{ maxWidth: 600, margin: "0 auto" }}>
                    <Title level={2}>Hii!</Title>
                    <Paragraph>
                        Ini adalah halaman utama aplikasi. klik menu{" "}
                        <b>Profil</b> atau <b>Dashboard</b> di atas untuk ihat
                        informasi lebih lengkap.
                    </Paragraph>
                </Card>
            </Content>

            <Footer style={{ textAlign: "center" }}>SM ©2026</Footer>
        </Layout>
    );
}