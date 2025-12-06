import { Card } from '../../components/ui/Card';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CourseCalendar = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Calendrier des Cours</h1>
      <Card>
        <div className="p-4">
          <div className="flex justify-between items-center mb-4">
            <button className="p-2 rounded-md hover:bg-gray-100">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-semibold">Juin 2025</h2>
            <button className="p-2 rounded-md hover:bg-gray-100">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-px bg-gray-200 border border-gray-200">
            {['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map(day => (
              <div key={day} className="text-center font-semibold py-2 bg-white">{day}</div>
            ))}
            {Array.from({ length: 35 }).map((_, i) => (
              <div key={i} className={`h-24 bg-white p-2 border-t border-r border-gray-200 ${i < 6 ? 'bg-gray-50' : ''}`}>
                <div className={`font-semibold ${i < 6 ? 'text-gray-400' : ''}`}>{ i-5 > 0 && i-5 < 31 ? i-5 : ''}</div>
                {i === 8 && <div className="text-xs bg-blue-100 text-blue-800 rounded-md p-1 mt-1">Yoga Flow</div>}
                {i === 10 && <div className="text-xs bg-green-100 text-green-800 rounded-md p-1 mt-1">HIIT</div>}
                {i === 17 && <div className="text-xs bg-green-100 text-green-800 rounded-md p-1 mt-1">HIIT</div>}
                 {i === 21 && <div className="text-xs bg-purple-100 text-purple-800 rounded-md p-1 mt-1">Pilates</div>}
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CourseCalendar;