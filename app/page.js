'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { Suspense } from 'react'

// 详情页数据
const pageDetails = {
  product: {
    icon: '🛍️',
    title: '产品详情',
    color: '#667eea',
    content: `
      这是产品详情页面。在实际应用中，这里会显示：
      - 产品图片和描述
      - 价格信息
      - 库存状态
      - 购买按钮
    `
  },
  user: {
    icon: '👤',
    title: '用户中心',
    color: '#764ba2',
    content: `
      这是用户中心页面。在实际应用中，这里会显示：
      - 用户头像和基本信息
      - 账户设置
      - 订单历史
      - 收藏夹
    `
  },
  settings: {
    icon: '⚙️',
    title: '系统设置',
    color: '#f093fb',
    content: `
      这是系统设置页面。在实际应用中，这里会显示：
      - 通知偏好
      - 隐私设置
      - 主题切换
      - 语言选择
    `
  },
  analytics: {
    icon: '📊',
    title: '数据分析',
    color: '#4facfe',
    content: `
      这是数据分析页面。在实际应用中，这里会显示：
      - 访问统计图表
      - 用户行为分析
      - 转化率数据
      - 实时监控
    `
  }
}

// 详情页组件
function DetailPage({ pageId, onBack }) {
  const detail = pageDetails[pageId]
  
  if (!detail) {
    return (
      <div className="card">
        <button className="btn btn-back" onClick={onBack}>
          ← 返回首页
        </button>
        <h1>页面不存在</h1>
        <p>未找到 ID 为 "{pageId}" 的页面</p>
      </div>
    )
  }

  return (
    <div className="card">
      <button className="btn btn-back" onClick={onBack}>
        ← 返回首页
      </button>
      
      <div className="detail-header">
        <div className="detail-icon" style={{ background: `${detail.color}20` }}>
          {detail.icon}
        </div>
        <h2 className="detail-title">{detail.title}</h2>
      </div>
      
      <div className="detail-content">
        {detail.content.trim().split('\n').map((line, i) => (
          <p key={i}>{line.trim()}</p>
        ))}
      </div>
      
      <div className="current-page">
        当前路由: /?page={pageId}
      </div>
    </div>
  )
}

// 首页组件
function HomePage({ onNavigate }) {
  const pages = [
    { id: 'product', label: '产品详情', icon: '🛍️' },
    { id: 'user', label: '用户中心', icon: '👤' },
    { id: 'settings', label: '系统设置', icon: '⚙️' },
    { id: 'analytics', label: '数据分析', icon: '📊' },
  ]

  return (
    <div className="card">
      <h1>页面切换 Demo</h1>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '8px' }}>
        点击下方按钮，通过 query 参数 (?page=xxx) 切换到详情页
      </p>
      
      <div className="button-grid">
        {pages.map(page => (
          <button 
            key={page.id}
            className="btn btn-primary"
            onClick={() => onNavigate(page.id)}
          >
            {page.icon} {page.label}
          </button>
        ))}
      </div>
      
      <div className="current-page">
        当前路由: /
      </div>
    </div>
  )
}

// 主内容组件
function HomeContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  // 获取 URL 中的 page 参数
  const pageId = searchParams.get('page')
  
  // 导航到详情页
  const handleNavigate = (id) => {
    router.push(`?page=${id}`)
  }
  
  // 返回首页
  const handleBack = () => {
    router.push('/')
  }
  
  return (
    <div className="container">
      {pageId ? (
        <DetailPage pageId={pageId} onBack={handleBack} />
      ) : (
        <HomePage onNavigate={handleNavigate} />
      )}
    </div>
  )
}

// 主页面，使用 Suspense 包裹
export default function Home() {
  return (
    <Suspense fallback={
      <div className="container">
        <div className="card">
          <p style={{ textAlign: 'center' }}>加载中...</p>
        </div>
      </div>
    }>
      <HomeContent />
    </Suspense>
  )
}
