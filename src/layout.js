import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "./utils";
import {
  LayoutDashboard,
  Sprout,
  Leaf,
  BarChart3,
  Bell,
  FileText,
  Settings,
  Menu,
  X,
  User as UserIcon,
  LogOut,
} from "lucide-react";
import { getAuth, signOut } from "firebase/auth";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./components/ui/dropdown-menu";
import User from "./entities/User";

const navigationItems = [
  {
    title: "Dashboard",
    url: createPageUrl("Dashboard"),
    icon: LayoutDashboard,
    description: "Vista general"
  },
  {
    title: "Cultivos",
    url: createPageUrl("Cultivos"),
    icon: Sprout,
    description: "Gestión de cultivos"
  },
  {
    title: "Siembras",
    url: createPageUrl("Siembras"),
    icon: Leaf,
    description: "Control de siembras"
  },
  {
    title: "Monitoreo",
    url: createPageUrl("Monitoreo"),
    icon: BarChart3,
    description: "Variables ambientales"
  },
  {
    title: "Alertas",
    url: createPageUrl("Alertas"),
    icon: Bell,
    description: "Notificaciones"
  },
  {
    title: "Reportes",
    url: createPageUrl("Reportes"),
    icon: FileText,
    description: "Bitácoras y reportes"
  },
  {
    title: "Configuración",
    url: createPageUrl("Configuracion"),
    icon: Settings,
    description: "Ajustes del sistema"
  }
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const userData = await User.me();
      setUser(userData);
    } catch (error) {
      console.log("User not authenticated");
    }
  };

  const handleLogout = async () => {
    try {
      const auth = getAuth();
      await signOut(auth);
      window.location.reload();
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <style>
        {`
          :root {
            --primary: 16 185 129;
            --primary-foreground: 255 255 255;
            --secondary: 34 197 94;
            --accent: 59 130 246;
            --muted: 245 245 245;
          }
        `}
      </style>

      {/* Mobile Header */}
      <header className="lg:hidden bg-white/90 backdrop-blur-md border-b border-green-100 px-4 py-3 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-green-600"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <Sprout className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-gray-900 text-lg">SmartGarden</h1>
                <p className="text-xs text-green-600">Gestión Inteligente</p>
              </div>
            </div>
          </div>
          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-green-600">
                  <UserIcon className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem>
                  <UserIcon className="mr-2 h-4 w-4" />
                  {user.full_name}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Cerrar Sesión
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b border-green-100 shadow-lg">
            <nav className="py-4">
              {navigationItems.map((item) => (
                <Link
                  key={item.title}
                  to={item.url}
                  className={`flex items-center gap-3 px-4 py-3 hover:bg-green-50 transition-colors ${
                    location.pathname === item.url ? 'bg-green-50 border-r-2 border-green-500' : ''
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className={`w-5 h-5 ${
                    location.pathname === item.url ? 'text-green-600' : 'text-gray-500'
                  }`} />
                  <div>
                    <span className={`font-medium ${
                      location.pathname === item.url ? 'text-green-900' : 'text-gray-700'
                    }`}>
                      {item.title}
                    </span>
                    <p className="text-xs text-gray-500">{item.description}</p>
                  </div>
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:flex-col w-72 bg-white/80 backdrop-blur-md border-r border-green-100 min-h-screen">
          {/* Logo */}
          <div className="p-6 border-b border-green-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Sprout className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-gray-900 text-xl">SmartGarden</h1>
                <p className="text-sm text-green-600">Gestión Inteligente</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigationItems.map((item) => (
              <Link
                key={item.title}
                to={item.url}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  location.pathname === item.url
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <div className="flex-1">
                  <span className="font-medium">{item.title}</span>
                  <p className={`text-xs ${
                    location.pathname === item.url ? 'text-green-100' : 'text-gray-400'
                  }`}>
                    {item.description}
                  </p>
                </div>
                {item.title === "Alertas" && (
                  <Badge className="bg-red-500 text-white text-xs">3</Badge>
                )}
              </Link>
            ))}
          </nav>

          {/* User Profile */}
          {user && (
            <div className="p-4 border-t border-green-100">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="w-full justify-start p-3 hover:bg-green-50">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mr-3">
                      <UserIcon className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-left flex-1">
                      <p className="font-medium text-gray-900 text-sm">{user.full_name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56">
                  <DropdownMenuItem>
                    <UserIcon className="mr-2 h-4 w-4" />
                    Mi Perfil
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Cerrar Sesión
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
