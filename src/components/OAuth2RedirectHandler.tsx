import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

interface OAuth2RedirectHandlerProps {
  onLogin: (token: string) => void;
}

export function OAuth2RedirectHandler({ onLogin }: OAuth2RedirectHandlerProps) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const token = searchParams.get('token');

    if (token) {
      onLogin(token);
    } else {
      // Handle error case
      navigate('/login');
    }
  }, [location, navigate, onLogin]);

  return (
    <div>
      <p>Loading...</p>
    </div>
  );
}
