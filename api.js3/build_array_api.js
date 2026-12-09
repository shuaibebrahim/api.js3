
const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function buildArrays() {

    try {

        // Fetch API information
        const response = await fetch(API_URL);
        const data = await response.json();

        const books = data.books;
        const members = data.members;
        const loans = data.loans;


        // 1. Use forEach() and push() to create an array of books
        const bookList = [];

        books.forEach(book => {
            bookList.push({
                title: book.title,
                genre: book.genre
            });
        });

        console.log("1. Book List:", bookList);


        // 2. Use map() to get member full names
        const memberNames = members.map(member => {
            return member.firstName + " " + member.lastName;
        });

        console.log("2. Member Full Names:", memberNames);


        // 3. Get all genres without duplicates
        const genres = [...new Set(books.map(book => book.genre))];

        console.log("3. All Genres:", genres);


        // 4. Get books that are out of stock
        const outOfStock = books.filter(book => book.available === 0);

        console.log("4. Out of Stock Books:", outOfStock);


        // 5. Get overdue loans
        const today = new Date();

        const todayString =
            today.getFullYear() + "-" +
            String(today.getMonth() + 1).padStart(2, "0") + "-" +
            String(today.getDate()).padStart(2, "0");

        const overdueLoans = loans.filter(loan => {

            return loan.returned === null && loan.due < todayString;

        });

        console.log("5. Overdue Loans:", overdueLoans);


        // 6. Combine members and loans
        const memberLoanTotals = members.map(member => {

            const totalLoans = loans.filter(loan => {
                return loan.memberId === member.id;
            }).length;

            return {
                name: member.firstName + " " + member.lastName,
                totalLoans: totalLoans
            };

        });

        console.log("6. Member Loan Totals:", memberLoanTotals);


        // 7. BONUS: Display book list using template literals
        const htmlList = `
            <h2>Library Book List</h2>

            <ul>
                ${bookList.map(book => `
                    <li>${book.title} - ${book.genre}</li>
                `).join("")}
            </ul>
        `;

        // Display on webpage if running in a browser
        if (typeof document !== "undefined") {

            document.getElementById("bookList").innerHTML = htmlList;

        }

    }

    catch (error) {

        console.log("Error:", error);

    }

}

buildArrays();


