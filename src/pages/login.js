import React, { useState } from 'react';
import { getAuth, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { Link } from 'react-router-dom';
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Sprout } from 'lucide-react';
//import { FcGoogle } from 'react-icons/fc';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const auth = getAuth();
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError("Correo electrónico o contraseña incorrectos.");
      console.error("Error al iniciar sesión:", err);
    }
  };

  /*const handleGoogleSignIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(getAuth(), provider);
    } catch (err) {
      setError("Error al iniciar sesión con Google.");
      console.error("Error al iniciar sesión con Google:", err);
    }
  };*/

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Card className="w-full max-w-md p-6 bg-white shadow-lg rounded-xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-md">
              <Sprout className="w-8 h-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold text-gray-900">
            Bienvenido a SmartGarden
          </CardTitle>
          <CardDescription className="mt-2 text-gray-600">
            Inicia sesión para continuar
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col space-y-4">
          {/*<Button onClick={handleGoogleSignIn} variant="outline" className="w-full">
            <FcGoogle className="mr-2 h-5 w-5" />
            Continuar con Google
          </Button>
          <div className="flex items-center justify-center text-sm text-gray-400 my-4">
            <hr className="w-full border-t border-gray-200" />
            <span className="mx-2">o</span>
            <hr className="w-full border-t border-gray-200" />
          </div>*/}
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Correo electrónico</Label>
              <Input
                id="email"
                type="email"
                placeholder="tu@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Contraseña</Label>
                <Link to="/forgot-password" className="text-sm font-medium text-green-600 hover:text-green-700">
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && (
              <div className="bg-red-50 text-red-700 text-sm p-3 rounded-lg text-center">
                {error}
              </div>
            )}
            <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
              Iniciar Sesión
            </Button>
          </form>
        </CardContent>
        <CardFooter className="text-center text-sm text-gray-600">
          <p>¿No tienes una cuenta? <Link to="/register" className="text-green-600 font-medium hover:text-green-700">Regístrate</Link></p>
        </CardFooter>
      </Card>
    </div>
  );
}
