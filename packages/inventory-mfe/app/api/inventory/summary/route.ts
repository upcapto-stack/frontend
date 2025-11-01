import { NextResponse } from 'next/server'

export async function GET() {
	return NextResponse.json({
		totalItems: 1350,
		inStock: 1250,
		lowStock: 45,
		outOfStock: 55,
		totalValue: 4520000,
		averagePrice: 3350,
		categories: 28,
		suppliers: 42,
		locations: 7,
	})
}










