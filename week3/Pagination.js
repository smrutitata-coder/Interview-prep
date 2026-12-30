const { useState } = React;

const ALL_ITEMS = Array.from({ length: 25 }, (_, i) => `Item ${i + 1}`);

export default function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const noOfBtns = ALL_ITEMS.length / itemsPerPage

  const btns = Array.from({ length: noOfBtns }, (_, i) => `${i + 1}`)

  const strtIndex = (currentPage -1) * itemsPerPage
  const endIndex = currentPage * itemsPerPage
  
  const items = ALL_ITEMS.slice(strtIndex, endIndex)

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h2>Pagination</h2>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
      <button disabled={currentPage === 1} onClick={() => setCurrentPage((prev) => prev - 1)}>Prev</button>
        {btns.map((btn, index) => (
          <button
            key={btn}
            style={{ border: currentPage === index + 1 ? '1px solid red' : '1px solid black' }}
            onClick={() => setCurrentPage(index + 1)}
          >
            {btn}
          </button>
        ))}
         <button disabled={currentPage === btns.length} onClick={() => setCurrentPage((prev) => prev + 1)}>Next</button>
      </div>
    </div>
  );
}