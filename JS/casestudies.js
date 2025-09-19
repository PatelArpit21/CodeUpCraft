// const totalRows = 18;
// const rowsPerPage = 6;
// let currentPage = 1;

// function generateRows(page) {
//     const content = document.getElementById('content');
//     content.innerHTML = '';
//     const start = (page - 1) * rowsPerPage;
//     const end = Math.min(start + rowsPerPage, totalRows);
//     for (let i = start + 1; i <= end; i++) {
//         const div = document.createElement('div');
//         div.classList.add('row-container');
//         div.textContent = Row ${i};
//         div.style.background = url('https://source.unsplash.com/random/1920x1080?sig=${i}') no-repeat center center/cover;
//         content.appendChild(div);
//     }
// }

// function updatePaginationButtons() {
//     for (let i = 1; i <= 3; i++) {
//         document.getElementById(page${i}).classList.remove('btn-primary');
//     }
//     document.getElementById(page${currentPage}).classList.add('btn-primary');
//     document.getElementById('prev').disabled = currentPage === 1;
//     document.getElementById('next').disabled = currentPage === 3;
// }

// function changePage(page) {
//     currentPage = page;
//     generateRows(currentPage);
//     updatePaginationButtons();
// }

// document.getElementById('prev').addEventListener('click', () => { if (currentPage > 1) changePage(currentPage - 1); });
// document.getElementById('next').addEventListener('click', () => { if (currentPage < 3) changePage(currentPage + 1); });
// document.getElementById('page1').addEventListener('click', () => changePage(1));
// document.getElementById('page2').addEventListener('click', () => changePage(2));
// document.getElementById('page3').addEventListener('click', () => changePage(3));

// generateRows(currentPage);
// updatePaginationButtons();