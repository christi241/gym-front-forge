import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { PlusCircle, MapPin, Calendar } from 'lucide-react';

const events = [
  {
    title: 'Bootcamp de Printemps',
    date: '15 Juin 2025',
    location: 'En ligne',
    description: 'Un bootcamp intensif de 3 jours pour booster votre forme physique.',
  },
  {
    title: 'Séminaire Nutrition',
    date: '28 Juin 2025',
    location: 'Club House',
    description: 'Apprenez les bases d\'une alimentation saine avec notre expert.',
  },
];

const EventManagement = () => {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Gestion des Événements</h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Créer un Événement
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.map((event, index) => (
          <Card key={index}>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">{event.title}</h3>
              <div className="flex items-center text-gray-500 mb-2">
                <Calendar className="h-4 w-4 mr-2" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center text-gray-500 mb-4">
                <MapPin className="h-4 w-4 mr-2" />
                <span>{event.location}</span>
              </div>
              <p className="text-gray-700 mb-4">{event.description}</p>
              <div className="flex space-x-2">
                <Button variant="outline">Gérer</Button>
                <Button variant="destructive">Annuler</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default EventManagement;