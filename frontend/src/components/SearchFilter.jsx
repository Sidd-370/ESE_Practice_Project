import "../styles/Form.css";

function SearchFilter({
  search,
  setSearch,
  filterSkill,
  setFilterSkill,
}) {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Search Candidate"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <input
        type="text"
        placeholder="Filter Skill"
        value={filterSkill}
        onChange={(e) => setFilterSkill(e.target.value)}
      />
    </div>
  );
}

export default SearchFilter;