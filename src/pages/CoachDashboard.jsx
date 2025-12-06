import { Card } from '../../components/ui/Card';
import { Calendar, Users, BarChart } from 'lucide-react';

const CoachDashboard = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-2">Tableau de Bord Coach</h1>
      <p className="text-gray-600 mb-6">Bienvenue, Coach Amina!</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-4">
          <div className="flex items-center">
            <Calendar className="h-6 w-6 text-blue-500 mr-4" />
            <div>
              <h3 className="text-lg font-semibold">Cours Aujourd'hui</h3>
              <p className="text-2xl font-bold">3</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center">
            <Users className="h-6 w-6 text-green-500 mr-4" />
            <div>
              <h3 className="text-lg font-semibold">Participants Total</h3>
              <p className="text-2xl font-bold">47</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center">
            <BarChart className="h-6 w-6 text-purple-500 mr-4" />
            <div>
              <h3 className="text-lg font-semibold">Taux de Présence Moyen</h3>
              <p className="text-2xl font-bold">92%</p>
            </div>
          </div>
        </Card>
      </div>
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Mes prochains cours</h2>
        <Card>
          <ul className="divide-y divide-gray-200">
            <li className="p-4 flex justify-between items-center">
              <div>
                <p className="font-semibold">Yoga Vinyasa</p>
                <p className="text-sm text-gray-500">10:00 - 11:00</p>
              </div>
              <span className="text-gray-600">15 participants</span>
            </li>
            <li className="p-4 flex justify-between items-center">
              <div>
                <p className="font-semibold">HIIT Intense</p>
                <p className="text-sm text-gray-500">18:00 - 18:45</p>
              </div>
              <span className="text-gray-600">12 participants</span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default CoachDashboard;