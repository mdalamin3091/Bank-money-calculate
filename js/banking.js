function calculateMoney(inputId, currentAmountId, totalBalanceId, isAdd) {
    const inputField = document.getElementById(inputId);
    const amountDisplay = document.getElementById(currentAmountId);
    const balanceDisplay = document.getElementById(totalBalanceId);

    // 1. Parse values and handle validation
    const inputValue = parseFloat(inputField.value);
    const currentAmount = parseFloat(amountDisplay.innerText);
    const currentBalance = parseFloat(balanceDisplay.innerText);

    // Clean up the UI immediately
    inputField.value = "";

    if (isNaN(inputValue) || inputValue <= 0) {
        return alert("Please enter a valid positive number");
    }

    // 2. Update the individual category (Deposit/Withdraw)
    const newCategoryTotal = currentAmount + inputValue;
    amountDisplay.innerText = newCategoryTotal;

    // 3. Update the main balance based on isAdd boolean
    // Using a Ternary Operator for cleaner logic
    const updatedBalance = isAdd 
        ? currentBalance + inputValue 
        : currentBalance - inputValue;

    balanceDisplay.innerText = updatedBalance;

    return updatedBalance;
}
