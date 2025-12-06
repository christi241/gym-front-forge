import { Card } from '../../components/ui/Card';
import { BarChart, Users, Calendar, CheckSquare } from 'lucide-react';

const DashboardAdmin = () => {
  const stats = [
    { title: 'Membres Actifs', value: '1,204', icon: <Users className="h-6 w-6 text-blue-500" /> },
    { title: 'Cours Planifiés', value: '82', icon: <Calendar className="h-6 w-6 text-green-500" /> },
    { title: 'Événements à Venir', value: '12', icon: <CheckSquare className="h-6 w-6 text-yellow-500" /> },
    { title: 'Taux de Présence', value: '88%', icon: <BarChart className="h-6 w-6 text-purple-500" /> },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Tableau de Bord Administrateur</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-600">{stat.title}</h3>
              {stat.icon}
            </div>
            <p className="text-4xl font-bold mt-4">{stat.value}</p>
          </Card>
        ))}
      </div>
      <div className="mt-8">
        <Card>
          <div className="p-4">
            <h3 className="text-xl font-semibold mb-4">Aperçu des Activités Récentes</h3>
            <ul className="space-y-2">
              <li className="text-gray-700">Nouveau membre: Jean Dupont</li>
              <li className="text-gray-700">Cours de Yoga annulé</li>
              <li className="text-gray-700">Événement 'Bootcamp de Printemps' publié</li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DashboardAdmin;