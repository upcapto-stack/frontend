import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
	const data = Array.from({ length: 8 }).map((_, i) => ({
		id: `RPT-${i + 1}`,
		name: ['Stock Summary','Low Stock','Valuation','Movement'][i % 4] + ` ${i+1}`,
		type: ['summary','alert','valuation','movement'][i % 4],
		description: 'Auto-generated report',
		status: ((): 'generated' | 'pending' | 'failed' => (i % 7 === 0 ? 'pending' : 'generated'))(),
		createdDate: new Date(Date.now() - i * 86400000).toISOString(),
		createdBy: 'demo.user',
		format: (['pdf','excel','csv'] as const)[i % 3],
		size: `${(2.3 + i * 0.4).toFixed(1)} MB`,
		lastGenerated: new Date().toISOString(),
	}))
	return NextResponse.json(data)
}

export async function POST(req: NextRequest) {
	const body = await req.json()
	return NextResponse.json({ reportId: 'RPT-NEW', status: 'generated', message: `Report ${body?.reportType || 'custom'} generated` })
}
















