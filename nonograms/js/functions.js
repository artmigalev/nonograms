function checkingTable() {
    const cells = document.querySelectorAll(".cell");
    const mapPoints = Array.from(cells).map(
        (cell, i) => cell.classList.contains("active") && i,
    );
    return mapPoints.filter((element) => element !== false);
}

export default checkingTable;
