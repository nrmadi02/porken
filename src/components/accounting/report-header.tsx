import { Card, Flex, Typography, theme } from 'antd'
import type { ReactNode } from 'react'

interface ReportHeaderProps {
  title: string
  description: string
  children: ReactNode
}

export function ReportHeader({ title, description, children }: ReportHeaderProps) {
  const { token } = theme.useToken()

  return (
    <Card
      style={{
        borderRadius: 12,
        border: `1px solid ${token.colorBorderSecondary}`,
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
      }}
    >
      <Flex vertical gap={20}>
        <div>
          <Typography.Title level={4} style={{ margin: 0 }}>
            {title}
          </Typography.Title>
          <Typography.Paragraph type="secondary" style={{ margin: '4px 0 0', fontSize: 13 }}>
            {description}
          </Typography.Paragraph>
        </div>

        <Flex align="center" justify="space-between" wrap gap={12}>
          {children}
        </Flex>
      </Flex>
    </Card>
  )
}
