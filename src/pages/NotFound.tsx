// src/pages/NotFound.tsx - CREATE THIS
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Search, ArrowLeft } from 'lucide-react';
import Card from '../components/common/Card/Card';
import Button from '../components/common/Button/Button';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center p-4">
      <Card className="max-w-lg w-full text-center p-8">
        <div className="text-9xl font-bold text-primary-100 mb-4">404</div>
        <h1 className="text-3xl font-bold text-secondary-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-secondary-600 mb-8">
          The page you're looking for doesn't exist or has been moved. 
          Let's get you back on track.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card
            variant="outline"
            hover
            className="cursor-pointer p-4"
            onClick={() => navigate('/')}
          >
            <Home className="w-6 h-6 text-primary-600 mx-auto mb-2" />
            <div className="font-medium">Go Home</div>
          </Card>
          <Card
            variant="outline"
            hover
            className="cursor-pointer p-4"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="w-6 h-6 text-primary-600 mx-auto mb-2" />
            <div className="font-medium">Go Back</div>
          </Card>
          <Card
            variant="outline"
            hover
            className="cursor-pointer p-4"
            onClick={() => navigate('/admin')}
          >
            <Search className="w-6 h-6 text-primary-600 mx-auto mb-2" />
            <div className="font-medium">Admin Dashboard</div>
          </Card>
        </div>

        <div className="border-t border-secondary-200 pt-6">
          <p className="text-secondary-500 text-sm mb-4">
            Can't find what you're looking for?
          </p>
          <Button
            variant="outline"
            onClick={() => navigate('/')}
            icon={<Home className="w-4 h-4" />}
          >
            Return to Homepage
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default NotFound;