import { NextResponse } from 'next/server'

export async function GET() {
	const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
	return NextResponse.json({
		stockLevels: { inStock: 1250, lowStock: 45, outOfStock: 55, total: 1350 },
		categoryDistribution: [
			{ category: 'Electronics', count: 520, percentage: 38.5, value: 2250000 },
			{ category: 'Furniture', count: 410, percentage: 30.4, value: 1450000 },
			{ category: 'Accessories', count: 420, percentage: 31.1, value: 820000 },
		],
		movementTrends: months.map((m, i) => ({ month: m, incoming: 200 + (i*7)%60, outgoing: 180 + (i*9)%50, net: 20 + (i%5) })),
		valueAnalysis: { totalValue: 4520000, averageValue: 3350, topValueItems: 42, valueGrowth: 12.4 },
		locationAnalysis: [
			{ location: 'WH-A', items: 520, value: 1800000, utilization: 78 },
			{ location: 'WH-B', items: 430, value: 1500000, utilization: 72 },
			{ location: 'WH-C', items: 400, value: 1220000, utilization: 64 },
		],
		supplierPerformance: [
			{ supplier: 'ABC Supplies', items: 340, value: 920000, rating: 4.6, lastDelivery: new Date().toISOString() },
			{ supplier: 'Global Traders', items: 280, value: 740000, rating: 4.2, lastDelivery: new Date(Date.now()-86400000*3).toISOString() },
			{ supplier: 'NextGen', items: 220, value: 620000, rating: 4.0, lastDelivery: new Date(Date.now()-86400000*7).toISOString() },
		],
	})
}
















