'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, List, Download, Search, Menu, X, ShieldCheck, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/buildingStore';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Logo } from './Logo';
import { useFilters } from '@/hooks/useFilters';

export function DashboardNavbar() {
  const { isAdminView, toggleAdminView, activeFilters, buildings, viewMode, setViewMode } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { filteredBuildings } = useFilters(buildings);

  const handleExport = () => {
    const params = new URLSearchParams();
    if (activeFilters.selectedTypes.length > 0) {
      params.append('types', activeFilters.selectedTypes.join(','));
    }
    params.append('minSize', String(activeFilters.sizeRange[0]));
    if (activeFilters.sizeRange[1] < 5000) {
      params.append('maxSize', String(activeFilters.sizeRange[1]));
    }
    params.append('confidence', String(activeFilters.confidence));
    window.open(`/api/export?${params.toString()}`, '_blank');
  };

  const revenuePotential = filteredBuildings.reduce((sum, b) => sum + (b.properties.estimatedValue || 0), 0);

  return (
    <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-20">
          
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-3">
               <Logo className="w-auto h-10" />
            </Link>
            
            <div className="hidden md:flex items-center bg-gray-100 rounded-lg p-1">
              <Button 
                size="sm" 
                onClick={() => setViewMode('map')}
                className={viewMode === 'map' ? 'bg-white shadow rounded-md text-primary' : 'bg-transparent text-gray-600 hover:text-gray-900'}
              >
                <Map className="w-4 h-4 mr-2" />
                Map View
              </Button>
              <Button 
                size="sm" 
                onClick={() => setViewMode('list')}
                variant="ghost" 
                className={viewMode === 'list' ? 'bg-white shadow rounded-md text-primary' : 'text-gray-600 hover:text-gray-900'}
              >
                <List className="w-4 h-4 mr-2" />
                List View
              </Button>
            </div>
          </div>
          
          <div className="hidden lg:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text"
                placeholder="Search by address, property ID, or location..."
                className="w-full pl-11 pr-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden xl:flex items-center gap-4">
              <div>
                <p className="text-xs text-gray-500">Buildings</p>
                <p className="font-bold text-gray-800">{filteredBuildings.length.toLocaleString()}</p>
              </div>
              <Separator orientation="vertical" className="h-8" />
              <div>
                <p className="text-xs text-gray-500">Coverage Area</p>
                <p className="font-bold text-gray-800">
                  {filteredBuildings.length > 0 
                    ? `${(filteredBuildings.reduce((sum, b) => sum + (b.properties.area_in_meters || 0), 0) / 1e6).toFixed(2)} km²`
                    : '0.00 km²'
                  }
                </p>
              </div>
            </div>
            
            <Button 
              onClick={toggleAdminView}
              className={`hidden md:flex transition-all shadow-sm ${
                isAdminView 
                  ? 'bg-red-600 text-white' 
                  : 'bg-white text-gray-700'
              }`}
              variant={isAdminView ? "destructive" : "outline"}
            >
              {isAdminView ? <ShieldCheck className="w-4 h-4 mr-2" /> : <Sun className="w-4 h-4 mr-2" />}
              {isAdminView ? 'Admin View' : 'Public View'}
            </Button>
            
            <Button variant="outline" className="hidden md:flex" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>
      
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-t border-gray-200 p-4 space-y-3"
          >
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Search..." className="w-full pl-9 pr-3 py-2 bg-gray-100 rounded-lg"/>
            </div>
            <Button onClick={toggleAdminView} variant="outline" className="w-full justify-center">Switch to {isAdminView ? 'Public' : 'Admin'} View</Button>
            <Button variant="outline" className="w-full justify-center" onClick={handleExport}><Download className="w-4 h-4 mr-2" /> Export Data</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
