import { useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'

function ContentPage() {
  const { id } = useParams()

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Content Details</h1>
        <p>Content ID: {id}</p>
      </div>
    </div>
  )
}

export default ContentPage