export default function SkeletonCard() {
    return (
      <div className="border rounded-lg p-4 shadow-sm animate-pulse">
        {/* Imagem placeholder */}
        <div className="bg-gray-200 h-40 w-full rounded-md mb-3"></div>
        
        {/* Linhas de texto simuladas */}
        <div className="bg-gray-200 h-4 w-3/4 rounded mb-2"></div>
        <div className="bg-gray-200 h-4 w-1/2 rounded mb-2"></div>
        
        {/* Preço */}
        <div className="bg-gray-200 h-6 w-1/3 rounded mb-4"></div>
        
        {/* Botão e ícone de favorito */}
        <div className="flex justify-between items-center">
          <div className="bg-gray-200 h-8 w-8 rounded-full"></div>
          <div className="bg-gray-200 h-8 w-20 rounded"></div>
        </div>
      </div>
    );
  }