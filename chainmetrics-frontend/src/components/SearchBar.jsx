export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search coins..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        padding: "10px",
        width: "100%",
        marginBottom: "20px",
        borderRadius: "8px",
        border: "1px solid #ccc",
      }}
    />
  );
}