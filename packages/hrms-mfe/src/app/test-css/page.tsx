'use client'

export default function TestCSSPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">CSS Test Page</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Card 1</h2>
            <p className="text-gray-600">This is a test card to check if CSS is working properly.</p>
          </div>
          
          <div className="bg-blue-500 text-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Card 2</h2>
            <p>This card has a blue background to test color classes.</p>
          </div>
          
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Card 3</h2>
            <p>This card has a gradient background to test gradient classes.</p>
          </div>
        </div>
        
        <div className="mt-8">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Test Button
          </button>
        </div>
      </div>
    </div>
  )
}
