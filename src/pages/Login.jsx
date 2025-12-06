import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

const InputComponent = ({...props}) => <input className="flex h-10 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" {...props} />;
const LabelComponent = ({...props}) => <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" {...props} />;

const Login = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Card className="w-full max-w-sm p-8">
        <h2 className="text-2xl font-bold text-center mb-6">Connexion</h2>
        <form className="space-y-4">
          <div>
            <LabelComponent htmlFor="email">Email</LabelComponent>
            <InputComponent id="email" type="email" placeholder="email@example.com" />
          </div>
          <div>
            <LabelComponent htmlFor="password">Mot de passe</LabelComponent>
            <InputComponent id="password" type="password" />
          </div>
          <Button type="submit" className="w-full">Se connecter</Button>
        </form>
      </Card>
    </div>
  );
};

export default Login;