function Pagination({ page, totalPages, onPageChange }) {
    const current = Number(page);
    const start = Math.max(1, current - 2);
    const end = Math.min(totalPages, current + 2);

    const numbers = [];
    for (let i = start; i <= end; i++) {
        numbers.push(i);
    }

    return (
        <div className="pagination">
            <button
                onClick={() => onPageChange(current - 1)}
                disabled={current <= 1}
                aria-label="Forrige side"
            >
                ←
            </button>
            <span>Side</span>
            {numbers.map((number) => (
                <button
                key={number}
                className={number === current ? "page-number active" : "page-number"}
                onClick={() => onPageChange(number)}
                >
                {number}
                </button>
            ))}
            <button
                onClick={() => onPageChange(current + 1)}
                disabled={current >= totalPages}
                aria-label="Neste side"
            >
                →
            </button>
        </div>
    );
}

export default Pagination;