'use client'
import React from 'react'
import TopHeader from '../../components/TopHeader'
import RepairHeader from './components/RepairHeader'
import RequestTable from './components/RequestTable'

const RepairsMaintenance = () => {
  return (
    <div>
      <TopHeader>
        <div className="flex items-center">
          <h3 className="text-black font-semibold text-2xl mb-0.5">
            Repairs & Maintenance
          </h3>
        </div>
      </TopHeader>
      <RepairHeader />
      <RequestTable />
    </div>
  )
}

export default RepairsMaintenance