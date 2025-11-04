import { NextResponse } from 'next/server'

export async function GET() {
	const data = Array.from({ length: 20 }).map((_, i) => ({
		id: `PM-${i + 1}`,
		name: `Product Master ${i + 1}`,
		type: ['Finished', 'Component'][i % 2],
		brand: ['Dell', 'Ikea', 'Belkin'][i % 3],
		variants: 1 + (i % 6),
		status: ((): 'active' | 'inactive' | 'discontinued' => (i % 17 === 0 ? 'inactive' : i % 23 === 0 ? 'discontinued' : 'active'))(),
		category: ['Electronics', 'Furniture', 'Accessories'][i % 3],
		subcategory: ['Laptops', 'Chairs', 'Cables'][i % 3],
		totalStock: 50 + (i * 7) % 400,
		totalValue: 50000 + i * 2500,
		lastUpdated: new Date().toISOString(),
		createdBy: 'demo.user'
	}))
	return NextResponse.json(data)
}
















