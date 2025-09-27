document.addEventListener("DOMContentLoaded", () => {console.log("hello")

    const expenseForm = document.getElementById("expense-form");
    const expenseName = document.getElementById("expense-name");
    const expenseAmount = document.getElementById("expense-amount");
    const expenseList = document.getElementById("expense-list");
    const totalAmount = document.getElementById("total-amount");


    let expenses = JSON.parse(localStorage.getItem("expenses")) || []
    console.log(expenses)

    //Render total amount
    renderTotalAmount();    
    
    //render all expenses
    renderExpenses()



    //Form Submission features
    expenseForm.addEventListener("submit", (e) => {
        e.preventDefault();
        let name = expenseName.value.trim();
        let amount = parseFloat(expenseAmount.value.trim());

        let newExpense = {
            id: Date.now(),
            name,
            amount
        };

        console.log(newExpense)
        expenses.push(newExpense);
        save(expenses);
        renderTotalAmount()
        renderExpenses();

        expenseName.value = ""
        expenseAmount.value = ""
    })


    //Save expenses to localStorage
    function save(expenses){
        localStorage.setItem("expenses", JSON.stringify(expenses))
    }

    //Calculate total expenses
    function calculateTotalExpenses(){
        let sum = 0;
        expenses.forEach(ele => {
            sum += ele.amount;
        });
        return sum;
    }

    //Function for Render Total Amount
    function renderTotalAmount(){
        totalAmount.textContent = `${calculateTotalExpenses()}`
    }


    //Function for Render Expenses Item
    function renderExpenses(){
        expenseList.innerText = "";
        expenses.forEach((expense) => {
            let li = document.createElement("li")
    
            li.innerHTML = `<span>${expense.name} - ${expense.amount}</span> <button data-id="${expense.id}">Delete</button>`;
    
            expenseList.appendChild(li);
        })

        
    }


    //EventListener for Delete a expenses
    expenseList.addEventListener("click", (e) => {
        if(e.target.tagName == "BUTTON"){
            let expenseId = parseInt(e.target.getAttribute("data-id"));

            expenses = expenses.filter((expense) => expense.id != expenseId);

            save(expenses)
            renderExpenses()
            renderTotalAmount();
        }
    })

})