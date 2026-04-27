import React, { useState } from 'react'
import { DATA } from './data'
import KPICards  from './components/KPICards'
import Funnel    from './components/Funnel'
import PICTable  from './components/PICTable'
import DocStatus from './components/DocStatus'
import FilterBar from './components/FilterBar'
import {
  MonthlyChart, SourceChart, PlatformChart,
  PICTrendChart, PortoChart, AreaChart, SrcQualChart,
} from './components/Charts'

const s = {
  topbar:  { background: '#1a1a2e', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  title:   { color: '#fff', fontSize: 20, fontWeight: 600 },
  sub:     { color: '#8892b0', fontSize: 12, marginTop: 3 },
  badge:   { background: '#1D9E75', color: '#fff', fontSize: 11, padding: '4px 12px', borderRadius: 20, fontWeight: 500 },
  body:    { padding: '20px 24px' },
  divider: { fontSize: 11, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '4px 0 14px', fontWeight: 600 },
  row2:    { display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16, marginBottom: 16 },
  row3:    { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 16 },
  row4:    { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 },
  card:    { background: '#fff', borderRadius: 10, padding: '16px 18px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' },
  cardTitle: { fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.04em' },
}

export default function App() {
  const [filters, setFilters] = useState({})

  const handleFilter = (key, val) => setFilters(f => ({ ...f, [key]: val }))

  // For now data is static; filter logic can be extended here
  const data = DATA

  return (
    <div>
      <div style={s.topbar}>
        <div>
          <div style={s.title}>◆ MOMOBIL Hot Leads Dashboard</div>
          <div style={s.sub}>Business Monitoring · 1,050 Hot Leads · Dec 2025 – Apr 2026</div>
        </div>
        <span style={s.badge}>● LIVE DATA</span>
      </div>

      <FilterBar filters={filters} onChange={handleFilter} />

      <div style={s.body}>
        <div style={s.divider}>■ Key Performance Indicators</div>
        <KPICards data={data} />

        <div style={s.divider}>■ Volume &amp; Funnel Analysis</div>
        <div style={s.row2}>
          <div style={s.card}>
            <div style={s.cardTitle}>Monthly Lead Volume</div>
            <MonthlyChart data={data} />
          </div>
          <div style={s.card}>
            <div style={s.cardTitle}>Application Status Funnel</div>
            <Funnel data={data} />
          </div>
        </div>

        <div style={s.divider}>■ Source &amp; Platform Analysis</div>
        <div style={s.row3}>
          <div style={s.card}>
            <div style={s.cardTitle}>Lead Source</div>
            <SourceChart data={data} />
          </div>
          <div style={s.card}>
            <div style={s.cardTitle}>Platform Distribution</div>
            <PlatformChart data={data} />
          </div>
          <div style={s.card}>
            <div style={s.cardTitle}>Source Quality</div>
            <SrcQualChart data={data} />
          </div>
        </div>

        <div style={s.divider}>■ PIC Performance</div>
        <div style={s.row2}>
          <div style={s.card}>
            <div style={s.cardTitle}>PIC Performance Scorecard</div>
            <PICTable data={data} />
          </div>
          <div style={s.card}>
            <div style={s.cardTitle}>PIC Monthly Trend</div>
            <PICTrendChart data={data} />
          </div>
        </div>

        <div style={s.divider}>■ Area &amp; Portfolio</div>
        <div style={s.row4}>
          <div style={s.card}>
            <div style={s.cardTitle}>Area / Regional Distribution</div>
            <AreaChart data={data} />
          </div>
          <div style={s.card}>
            <div style={s.cardTitle}>Portfolio Type (PORTO)</div>
            <PortoChart data={data} />
            <div style={{ ...s.cardTitle, marginTop: 16 }}>Document Readiness</div>
            <DocStatus data={data} />
          </div>
        </div>
      </div>
    </div>
  )
}
