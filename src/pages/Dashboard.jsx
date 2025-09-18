import React from 'react'
import { Layout, Typography } from 'antd'
import BookTable from '../components/books/BookTable'

const { Header, Content } = Layout
const {Title} = Typography

export default function Dashboard() {
  return (
    <Layout className="dashboard-layout">
      <Header className="dashboard-header">
        <Title level={3} className="dashboard-title">
          Book Management Dashboard
        </Title>
      </Header>
      <Content className="dashboard-content">
        <BookTable />
      </Content>
    </Layout>
  )
}
