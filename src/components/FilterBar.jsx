import React from 'react'

const s = {
  bar:    { background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '10px 24px', display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' },
  label:  { fontSize: 12, color: '#6b7280', fontWeight: 500 },
  select: { fontSize: 12, padding: '5px 10px', borderRadius: 6, border: '1px solid #d1d5db', background: '#fff', color: '#374151', cursor: 'pointer' },
}

const FILTERS = [
  { id: 'month',  label: 'Bulan',  options: ['Dec-25','Jan-26','Feb-26','Mar-26','Apr-26'] },
  { id: 'team',   label: 'Team',   options: ['TEAM 1','TEAM 2'] },
  { id: 'pic',    label: 'PIC',    options: ['MAWAR','DEBBY','AMI','ROZIE','RIDWAN','CELLO','STANLY'] },
  { id: 'source', label: 'Source', options: ['ADIRAKU','ADIRACOID','MOMOBIL','KPM PRIMA'] },
  { id: 'area',   label: 'Area',   options: ['JABODETABEK','SUMATERA 1','SUMATERA 2','SULAWESI','JAWA BARAT','JAWA TIMUR','KALIMANTAN','BALI-NUSRA'] },
]

export default function FilterBar({ filters, onChange }) {
  return (
    <div style={s.bar}>
      <span style={s.label}>Filter:</span>
      {FILTERS.map(f => (
        <select
          key={f.id}
          style={s.select}
          value={filters[f.id] || ''}
          onChange={e => onChange(f.id, e.target.value)}
        >
          <option value="">Semua {f.label}</option>
          {f.options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ))}
    </div>
  )
}
