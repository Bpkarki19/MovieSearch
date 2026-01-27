'use client'
import { Suspense } from "react";
import SearchBar from "./SearchBar";
import { useRouter, useSearchParams, usePathname } from "next/navigation";


function NavbarContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const activeTab = searchParams.get('category') || 'search';

  const handleClick = (id: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (id === 'rated') {
      params.set('category', 'rated');
      params.delete('query');
    } else {
      params.delete('category');
    }
    params.set('page', '1');
    router.push(`${pathname}?${params.toString()}`);
  };



  return (
    <div className="pb-8 pt-6">
      <div className="flex justify-center mb-6">
        <div className="flex space-x-8 border-b border-gray-200">
          <button
            onClick={() => handleClick('search')}
            className={`pb-4 px-4 text-lg font-medium transition-colors border-b-2 -mb-px ${activeTab === 'search'
              ? 'border-blue-500 text-blue-500'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
          >
            Search
          </button>

          <button
            onClick={() => handleClick('rated')}
            className={`pb-4 px-4 text-lg font-medium transition-colors border-b-2 -mb-px ${activeTab === 'rated'
              ? 'border-blue-500 text-blue-500'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
          >
            Rated
          </button>
        </div>
      </div>

      <div className="w-full max-w-2xl mx-auto px-4">
        {activeTab === 'search' && <SearchBar />}
      </div>
    </div>
  );
}

export default function Navbar() {
  return (
    <Suspense fallback={<div className="p-5 text-center">Loading Navigation...</div>}>
      <NavbarContent />
    </Suspense>
  );
}