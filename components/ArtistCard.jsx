import { MapPin, Tag, DollarSign, MessageCircle, Star, Heart } from 'lucide-react';

export default function ArtistCard({ name, category, price, location }) {
  const getCategoryIcon = (category) => {
    switch (category.toLowerCase()) {
      case 'singer': return '🎤';
      case 'dancer': return '💃';
      case 'dj': return '🎧';
      case 'speaker': return '🎙️';
      default: return '🎭';
    }
  };

  const getCategoryColor = (category) => {
    switch (category.toLowerCase()) {
      case 'singer': return 'bg-pink-100 text-pink-800 border-pink-200';
      case 'dancer': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'dj': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'speaker': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden hover:border-blue-200 hover:-translate-y-1">
      <div className="relative">
        <div className="h-48 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 relative overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
              <span className="text-3xl">{getCategoryIcon(category)}</span>
            </div>
          </div>
          
          <div className="absolute top-4 left-4">
            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${getCategoryColor(category)}`}>
              <Tag className="w-3 h-3" />
              {category}
            </span>
          </div>
          
          <div className="absolute top-4 right-4">
            <button className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 hover:bg-white/30 transition-colors">
              <Heart className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
            {name}
          </h3>
          
          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-4 h-4 ${i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
            ))}
            <span className="text-sm text-gray-600 ml-1">(4.0)</span>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-2 text-gray-600">
            <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-3 h-3 text-green-600" />
            </div>
            <span className="text-sm font-medium">{location}</span>
          </div>
          
          <div className="flex items-center gap-2 text-gray-600">
            <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-3 h-3 text-blue-600" />
            </div>
            <span className="text-sm font-medium">Starting from ₹{parseInt(price).toLocaleString('en-IN')}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg flex items-center justify-center gap-2">
            <MessageCircle className="w-4 h-4" />
            Get Quote
          </button>
          
          <button className="px-4 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 flex items-center justify-center">
            View Profile
          </button>
        </div>
      </div>

      <div className="px-6 pb-4">
        <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-100 pt-3">
          <span>Available this week</span>
          <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
            ✓ Verified
          </span>
        </div>
      </div>
    </div>
  );
}