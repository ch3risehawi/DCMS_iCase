// case_tracking.js

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.querySelector('.filters input[type="text"]');
  const typeFilter = document.querySelector('.filters select:nth-of-type(1)');
  const statusFilter = document.querySelector('.filters select:nth-of-type(2)');
  const tableRows = document.querySelectorAll('.case-table tbody tr');
  const applyBtn = document.querySelector('.filters button');

  function filterCases() {
    const searchValue = searchInput.value.toLowerCase();
    const typeValue = typeFilter.value.toLowerCase();
    const statusValue = statusFilter.value.toLowerCase();

    tableRows.forEach(row => {
      const caseNum = row.children[0].textContent.toLowerCase();
      const title = row.children[1].textContent.toLowerCase();
      const type = row.children[2].textContent.toLowerCase();
      const status = row.children[3].textContent.toLowerCase();

      const matchSearch = caseNum.includes(searchValue) || title.includes(searchValue);
      const matchType = typeValue === 'all types' || type === typeValue;
      const matchStatus = statusValue.includes('all') || status.includes(statusValue);

      row.style.display = matchSearch && matchType && matchStatus ? '' : 'none';
    });
  }

  applyBtn.addEventListener('click', filterCases);
});
