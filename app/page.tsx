'use client'

import { useState } from 'react'

interface Lead {
  id: number
  name: string
  company: string
  email: string
  status: 'hot' | 'warm' | 'cold'
  value: number
  lastContact: string
}

interface Deal {
  id: number
  name: string
  company: string
  value: number
  stage: string
  probability: number
  closeDate: string
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'leads' | 'deals'>('overview')

  const leads: Lead[] = [
    { id: 1, name: 'Sarah Johnson', company: 'Tech Corp', email: 'sarah@techcorp.com', status: 'hot', value: 50000, lastContact: '2 hours ago' },
    { id: 2, name: 'Mike Chen', company: 'StartupXYZ', email: 'mike@startupxyz.com', status: 'warm', value: 35000, lastContact: '1 day ago' },
    { id: 3, name: 'Emily Rodriguez', company: 'Big Enterprise', email: 'emily@bigent.com', status: 'hot', value: 120000, lastContact: '3 hours ago' },
    { id: 4, name: 'James Wilson', company: 'Local Business', email: 'james@local.com', status: 'cold', value: 15000, lastContact: '1 week ago' },
  ]

  const deals: Deal[] = [
    { id: 1, name: 'Tech Corp Integration', company: 'Tech Corp', value: 50000, stage: 'Proposal', probability: 75, closeDate: '2025-12-15' },
    { id: 2, name: 'StartupXYZ Package', company: 'StartupXYZ', value: 35000, stage: 'Negotiation', probability: 60, closeDate: '2025-12-20' },
    { id: 3, name: 'Big Enterprise Deal', company: 'Big Enterprise', value: 120000, stage: 'Discovery', probability: 40, closeDate: '2026-01-30' },
  ]

  const stats = {
    totalLeads: 147,
    activeDeals: 23,
    monthlyRevenue: 485000,
    conversionRate: 18.5,
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="logo">CRM Dashboard</div>
        <nav className="nav">
          <div
            className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <span>📊</span>
            <span>Overview</span>
          </div>
          <div
            className={`nav-item ${activeTab === 'leads' ? 'active' : ''}`}
            onClick={() => setActiveTab('leads')}
          >
            <span>👥</span>
            <span>Leads</span>
          </div>
          <div
            className={`nav-item ${activeTab === 'deals' ? 'active' : ''}`}
            onClick={() => setActiveTab('deals')}
          >
            <span>💼</span>
            <span>Deals</span>
          </div>
        </nav>
      </aside>

      <main className="main-content">
        <div className="header">
          <h1>
            {activeTab === 'overview' && 'Dashboard Overview'}
            {activeTab === 'leads' && 'Lead Management'}
            {activeTab === 'deals' && 'Deal Pipeline'}
          </h1>
        </div>

        {activeTab === 'overview' && (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-label">Total Leads</div>
                <div className="stat-value">{stats.totalLeads}</div>
                <div className="stat-change positive">↑ 12% from last month</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Active Deals</div>
                <div className="stat-value">{stats.activeDeals}</div>
                <div className="stat-change positive">↑ 8% from last month</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Monthly Revenue</div>
                <div className="stat-value">${(stats.monthlyRevenue / 1000).toFixed(0)}K</div>
                <div className="stat-change positive">↑ 15% from last month</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Conversion Rate</div>
                <div className="stat-value">{stats.conversionRate}%</div>
                <div className="stat-change negative">↓ 2% from last month</div>
              </div>
            </div>

            <div className="section">
              <div className="section-header">
                <h2 className="section-title">Recent Leads</h2>
                <button className="btn" onClick={() => setActiveTab('leads')}>View All</button>
              </div>
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Company</th>
                    <th>Status</th>
                    <th>Value</th>
                    <th>Last Contact</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.slice(0, 3).map(lead => (
                    <tr key={lead.id}>
                      <td>{lead.name}</td>
                      <td>{lead.company}</td>
                      <td><span className={`badge ${lead.status}`}>{lead.status}</span></td>
                      <td>${lead.value.toLocaleString()}</td>
                      <td>{lead.lastContact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'leads' && (
          <div className="section">
            <div className="section-header">
              <h2 className="section-title">All Leads</h2>
              <button className="btn">+ Add Lead</button>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Company</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Value</th>
                  <th>Last Contact</th>
                </tr>
              </thead>
              <tbody>
                {leads.map(lead => (
                  <tr key={lead.id}>
                    <td>{lead.name}</td>
                    <td>{lead.company}</td>
                    <td>{lead.email}</td>
                    <td><span className={`badge ${lead.status}`}>{lead.status}</span></td>
                    <td>${lead.value.toLocaleString()}</td>
                    <td>{lead.lastContact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'deals' && (
          <div className="section">
            <div className="section-header">
              <h2 className="section-title">Deal Pipeline</h2>
              <button className="btn">+ Add Deal</button>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Deal Name</th>
                  <th>Company</th>
                  <th>Value</th>
                  <th>Stage</th>
                  <th>Probability</th>
                  <th>Close Date</th>
                </tr>
              </thead>
              <tbody>
                {deals.map(deal => (
                  <tr key={deal.id}>
                    <td>{deal.name}</td>
                    <td>{deal.company}</td>
                    <td>${deal.value.toLocaleString()}</td>
                    <td>{deal.stage}</td>
                    <td>{deal.probability}%</td>
                    <td>{deal.closeDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  )
}
