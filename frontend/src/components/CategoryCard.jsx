// CategoryCard.jsx - Displays a single category card

import { useNavigate } from 'react-router-dom';

function CategoryCard({ category }) {
  const navigate = useNavigate();

  const handleClick = () => {
    // Navigate to doctors page with category ID
    navigate(`/doctors/${category.category_id}`, {
      state: { categoryName: category.category_name }
    });
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer p-6 border-2 border-gray-200 hover:border-blue-500"
    >
      <div className="text-4xl mb-4 text-center">
        {getCategoryIcon(category.category_name)}
      </div>
      <h3 className="text-xl font-bold text-gray-800 text-center mb-2">
        {category.category_name}
      </h3>
      <p className="text-gray-600 text-sm text-center">
        {category.description}
      </p>
      <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
        View Doctors
      </button>
    </div>
  );
}

// Helper function to get emoji icon based on category
function getCategoryIcon(categoryName) {
  const icons = {
    'Cardiology': '❤️',
    'Neurology': '🧠',
    'Orthopedics': '🦴',
    'Pediatrics': '👶',
    'Dermatology': '✨',
  };
  return icons[categoryName] || '🏥';
}

export default CategoryCard;