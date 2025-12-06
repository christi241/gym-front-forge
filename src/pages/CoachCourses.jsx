import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

const courses = [
  { title: 'Yoga Vinyasa', time: '10:00 - 11:00', enrolled: 15, capacity: 20 },
  { title: 'HIIT Intense', time: '18:00 - 18:45', enrolled: 12, capacity: 15 },
  { title: 'Pilates Fondamental', time: 'Mercredi 12:00', enrolled: 8, capacity: 12 },
];

const CoachCourses = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Mes Cours</h1>
      <div className="space-y-6">
        {courses.map((course, index) => (
          <Card key={index} className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div>
              <h2 className="text-xl font-bold">{course.title}</h2>
              <p className="text-gray-600">{course.time}</p>
              <p className="text-sm text-gray-500 mt-2">Participants: {course.enrolled} / {course.capacity}</p>
            </div>
            <div className="mt-4 sm:mt-0">
              <Button>Gérer la liste</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CoachCourses;