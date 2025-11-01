import { NextRequest, NextResponse } from 'next/server'

const items = Array.from({ length: 50 }).map((_, i) => ({
	id: `INV-${1000 + i}`,
	sku: `SKU-${1000 + i}`,
	name: `Product ${i + 1}`,
	description: 'High quality item',
	category: ['Electronics', 'Furniture', 'Accessories'][i % 3],
	subcategory: ['Laptops', 'Chairs', 'Cables'][i % 3],
	brand: ['Dell', 'Ikea', 'Belkin'][i % 3],
	model: `M-${i + 1}`,
	productType: ['Finished', 'Component'][i % 2],
	variant: ['Red', 'Blue', 'Green'][i % 3],
	currentStock: Math.floor(Math.random() * 200),
	minStock: 25,
	maxStock: 300,
	reorderLevel: 30,
	reorderQty: 50,
	unit: 'pcs',
	location: ['WH-A', 'WH-B', 'WH-C'][i % 3],
	bin: `B-${(i % 20) + 1}`,
	unitPrice: 1500 + i * 10,
	costPrice: 1200 + i * 8,
	taxRate: 18,
	currency: 'INR',
	supplier: ['ABC Supplies', 'Global Traders', 'NextGen'][i % 3],
	status: ((): 'active' | 'inactive' | 'discontinued' => (i % 15 === 0 ? 'inactive' : i % 22 === 0 ? 'discontinued' : 'active'))(),
	lastUpdated: new Date().toISOString(),
	createdBy: 'demo.user'
}))

export async function GET(req: NextRequest) {
	const url = new URL(req.url)
	const q = url.searchParams.get('q')?.toLowerCase()
	let data = items
	if (q) {
		data = data.filter(x => x.name.toLowerCase().includes(q) || x.sku.toLowerCase().includes(q))
	}
	return NextResponse.json(data)
}

export async function POST(req: NextRequest) {
	const body = await req.json()
	const created = { ...body, id: `INV-${1000 + items.length}`, lastUpdated: new Date().toISOString(), createdBy: 'demo.user' }
	return NextResponse.json(created, { status: 201 })
}










