import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Search, UserPlus } from 'lucide-react';

const members = [
  { id: 1, name: 'Adama Traoré', email: 'adama.traore@example.com', status: 'Actif', joinDate: '2023-01-15' },
  { id: 2, name: 'Fatou Ndiaye', email: 'fatou.ndiaye@example.com', status: 'Actif', joinDate: '2023-02-20' },
  { id: 3, name: 'Kwame Nkrumah', email: 'kwame.nkrumah@example.com', status: 'Inactif', joinDate: '2022-11-10' },
  { id: 4, name: 'Amina Diallo', email: 'amina.diallo@example.com', status: 'Actif', joinDate: '2023-05-01' },
];

const InputComponent = ({...props}) => <input className="flex h-10 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" {...props} />;

const MemberList = () => {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Liste des Membres</h1>
        <Button>
          <UserPlus className="mr-2 h-4 w-4" /> Ajouter un Membre
        </Button>
      </div>
      <Card className="p-4">
        <div className="flex items-center mb-4">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            <InputComponent placeholder="Rechercher un membre..." className="pl-8" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="p-4">Nom</th>
                <th className="p-4">Email</th>
                <th className="p-4">Statut</th>
                <th className="p-4">Date d'inscription</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium">{member.name}</td>
                  <td className="p-4 text-gray-600">{member.email}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${ member.status === 'Actif' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800' }`}>
                      {member.status}
                    </span>
                  </td>
                  <td className="p-4 text-gray-600">{member.joinDate}</td>
                  <td className="p-4">
                    <Button variant="outline" size="sm">Détails</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default MemberList;