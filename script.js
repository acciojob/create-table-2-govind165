function createTable() {
    //Write your code here
	const rn = prompt("Input number of rows");
    const cn = prompt("Input number of columns");

    // Check numeric values
    if (rn === null || cn === null || rn.trim() === "" || cn.trim() === "") {
        return;
    }

    if (isNaN(rn) || isNaN(cn)) {
        return;
    }

    const rows = Number(rn);
    const cols = Number(cn);

    // Check zero and negative values
    if (rows <= 0 || cols <= 0) {
        alert("Please enter positive numbers");
        return;
    }

    const table = document.getElementById("myTable");

    // Clear previous table
    table.innerHTML = "";

    // Create rows and columns
    for (let i = 0; i < rows; i++) {

        const newRow = table.insertRow();

        for (let j = 0; j < cols; j++) {

            const newCell = newRow.insertCell();

            newCell.textContent = `Row-${i} Column-${j}`;

        }
    }
}
  

