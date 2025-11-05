import { NextResponse } from 'next/server'

export async function GET() {
	const data = Array.from({ length: 12 }).map((_, i) => ({
		id: `INV-LS-${i + 1}`,
		sku: `SKU-LS-${i + 1}`,
		name: `Low Stock Item ${i + 1}`,
		category: ['Electronics', 'Furniture'][i % 2],
		currentStock: 5 + (i % 6),
		minStock: 20,
		difference: 20 - (5 + (i % 6)),
		priority: ((): 'high' | 'medium' | 'low' => (i % 3 === 0 ? 'high' : i % 3 === 1 ? 'medium' : 'low'))(),
		lastMovement: new Date(Date.now() - i * 86400000).toISOString(),
		supplier: ['ABC Supplies', 'Global Traders'][i % 2],
		unitPrice: 1200 + i * 25,
		reorderQty: 50
	}))
	return NextResponse.json(data)
}

















