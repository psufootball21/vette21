"use client"

import type React from "react"

interface CasinoTableProps {
  children: React.ReactNode
  className?: string
}

export default function CasinoTable({ children, className = "" }: CasinoTableProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Table felt background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-800 via-green-700 to-green-900 rounded-3xl shadow-2xl">
        {/* Felt texture overlay */}
        <div
          className="absolute inset-0 opacity-30 rounded-3xl"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3Ccircle cx='53' cy='53' r='1'/%3E%3Ccircle cx='7' cy='53' r='1'/%3E%3Ccircle cx='53' cy='7' r='1'/%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3Ccircle cx='15' cy='15' r='1'/%3E%3Ccircle cx='45' cy='45' r='1'/%3E%3Ccircle cx='15' cy='45' r='1'/%3E%3Ccircle cx='45' cy='15' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        {/* Inner shadow for depth */}
        <div className="absolute inset-0 rounded-3xl shadow-inner-lg" />

        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/5 rounded-3xl" />
      </div>

      {/* Table border */}
      <div className="absolute inset-0 border-4 border-amber-600 rounded-3xl shadow-lg">
        <div className="absolute inset-0 border-2 border-amber-400 rounded-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-8">{children}</div>
    </div>
  )
}
