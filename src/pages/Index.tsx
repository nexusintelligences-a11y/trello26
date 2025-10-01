import { useState } from 'react';
import { Board } from '@/components/Board';
import { Board as BoardType } from '@/types/kanban';
import { initialBoard } from '@/data/mockData';
import { ChevronDown, Star, Users, MoreHorizontal, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useFilters } from '@/contexts/FiltersContext';

const Index = () => {
  const [board, setBoard] = useState<BoardType>(initialBoard);
  const [filterSidebarOpen, setFilterSidebarOpen] = useState(false);
  const { hasActiveFilters } = useFilters();

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-primary">Kanban Board</h1>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="font-semibold">
              {board.title}
              <ChevronDown className="w-4 h-4 ml-1" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Star className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setFilterSidebarOpen(true)}
            data-testid="button-open-filters"
            className="relative"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filtro
            {hasActiveFilters && (
              <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                !
              </Badge>
            )}
          </Button>
          <Button variant="ghost" size="sm">
            <Users className="w-4 h-4 mr-2" />
            Compartilhar
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Board */}
      <Board 
        board={board} 
        onUpdateBoard={setBoard}
        filterSidebarOpen={filterSidebarOpen}
        onFilterSidebarChange={setFilterSidebarOpen}
      />
    </div>
  );
};

export default Index;
