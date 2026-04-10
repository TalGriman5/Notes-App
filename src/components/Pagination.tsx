
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) { 
  let pageNumbers: number[] = [];
  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(i);
    }
  } 
  else {
    if (currentPage < 3) {
      pageNumbers = [1, 2, 3, 4, 5];
    } else if (currentPage > totalPages - 2) {
      pageNumbers = [totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    } else {
      pageNumbers = [currentPage - 2, currentPage - 1, currentPage, currentPage + 1, currentPage + 2];
    }
  }
  return (
    <div className="pagination">
      <button 
        name="first" 
        onClick={() => onPageChange(1)} 
        disabled={currentPage === 1}
      >
        First
      </button>

      <button 
        name="previous" 
        onClick={() => onPageChange(currentPage - 1)} 
        disabled={currentPage === 1}
      >
        Previous
      </button>

      {pageNumbers.map((num) => (
        <button
          key={num}
          name={`page-${num}`}
          onClick={() => onPageChange(num)}
          disabled={currentPage === num}
          style={{ fontWeight: currentPage === num ? 'bold' : 'normal' }}
        >
          {num}
        </button>
      ))}
      
      <button 
        name="next" 
        onClick={() => onPageChange(currentPage + 1)} 
        disabled={currentPage === totalPages}
      >
        Next
      </button>

      <button 
        name="last" 
        onClick={() => onPageChange(totalPages)} 
        disabled={currentPage === totalPages}
      >
        Last
      </button>
    </div>
  );
}